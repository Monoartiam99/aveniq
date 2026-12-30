import dotenv from 'dotenv';
import express from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {z} from 'zod';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const isProd = process.env.NODE_ENV === 'production';
const PORT = Number(process.env.PORT) || 3000;

const contactPayloadSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name.').max(120),
  businessName: z.string().trim().min(1, 'Please enter your business name.').max(140),
  email: z.string().trim().email('Please enter a valid email address.').max(160),
  country: z.string().trim().min(2, 'Please enter your country.').max(100),
  phone: z
    .string()
    .trim()
    .max(40)
    .optional()
    .default('')
    .refine(
      (val) => val === '' || /^[+\d\s\-()]{6,40}$/.test(val),
      'Please enter a valid phone number.',
    ),
  service: z.string().trim().min(1, 'Please select a service.').max(160),
  budget: z.string().trim().min(1, 'Please select an estimated budget.').max(100),
  description: z
    .string()
    .trim()
    .min(20, 'Please share at least 20 characters about your project.')
    .max(3000),
  companyWebsite: z.string().max(200).optional().default(''),
});

// Simple bounded in-memory rate limiter for contact endpoint
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateBuckets = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateBuckets.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    rateBuckets.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateBuckets.set(ip, timestamps);
  if (rateBuckets.size > 5000) {
    const oldestKey = rateBuckets.keys().next().value;
    if (oldestKey) rateBuckets.delete(oldestKey);
  }
  return false;
}

function isSafeWebhookUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host === '169.254.169.254' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      /^172\.(1[6-9]|2\d|3[01])\./.test(host)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({limit: '32kb'}));

  app.get('/api/health', (_req, res) => {
    const hasResend = Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL);
    const hasWebhook = Boolean(
      process.env.CONTACT_WEBHOOK_URL && isSafeWebhookUrl(process.env.CONTACT_WEBHOOK_URL),
    );
    res.json({
      ok: true,
      contactDeliveryConfigured: hasResend || hasWebhook,
    });
  });

  app.post('/api/contact', async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        message: 'Too many submissions from this connection. Please wait a few minutes and try again.',
      });
      return;
    }

    const parsed = contactPayloadSchema.safeParse(req.body);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || '');
        if (key && !fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      res.status(400).json({
        ok: false,
        errors: fieldErrors,
        message: 'Please review the highlighted fields before submitting.',
      });
      return;
    }

    const data = parsed.data;

    // Honeypot check: reject automated bot fills
    if (data.companyWebsite && data.companyWebsite.trim().length > 0) {
      res.status(400).json({
        ok: false,
        message: 'Submission could not be accepted. Please try again without autofilling hidden fields.',
      });
      return;
    }

    const referenceId = `AVQ-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const resendApiKey = process.env.RESEND_API_KEY?.trim();
    const contactToEmail = process.env.CONTACT_TO_EMAIL?.trim();
    const contactFromEmail =
      process.env.CONTACT_FROM_EMAIL?.trim() || 'Aveniq Digital <onboarding@resend.dev>';
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();

    if (resendApiKey && contactToEmail) {
      try {
        const emailHtml = `
          <h2>New Project Inquiry (${escapeHtml(referenceId)})</h2>
          <p><strong>Name:</strong> ${escapeHtml(data.fullName)}</p>
          <p><strong>Business:</strong> ${escapeHtml(data.businessName)}</p>
          <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
          <p><strong>Country:</strong> ${escapeHtml(data.country)}</p>
          <p><strong>Phone:</strong> ${escapeHtml(data.phone || 'Not provided')}</p>
          <p><strong>Service:</strong> ${escapeHtml(data.service)}</p>
          <p><strong>Estimated Budget:</strong> ${escapeHtml(data.budget)}</p>
          <hr />
          <p>${escapeHtml(data.description).replace(/\n/g, '<br />')}</p>
        `;

        const response = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendApiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: contactFromEmail,
            to: [contactToEmail],
            reply_to: data.email,
            subject: `[AVENIQ Inquiry ${referenceId}] ${data.businessName} — ${data.service}`,
            html: emailHtml,
          }),
        });

        if (!response.ok) {
          res.status(502).json({
            ok: false,
            delivered: false,
            message: 'The email delivery provider rejected the request. Please verify server email settings.',
          });
          return;
        }

        res.status(200).json({
          ok: true,
          delivered: true,
          referenceId,
          message: 'Your inquiry has been delivered to our team.',
        });
        return;
      } catch {
        res.status(502).json({
          ok: false,
          delivered: false,
          message: 'Could not reach the email delivery service. Please try again shortly.',
        });
        return;
      }
    }

    if (webhookUrl && isSafeWebhookUrl(webhookUrl)) {
      try {
        const response = await fetch(webhookUrl, {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({
            referenceId,
            receivedAt: new Date().toISOString(),
            fullName: data.fullName,
            businessName: data.businessName,
            email: data.email,
            country: data.country,
            phone: data.phone,
            service: data.service,
            budget: data.budget,
            description: data.description,
          }),
        });

        if (!response.ok) {
          res.status(502).json({
            ok: false,
            delivered: false,
            message: 'The configured webhook endpoint did not accept the inquiry.',
          });
          return;
        }

        res.status(200).json({
          ok: true,
          delivered: true,
          referenceId,
          message: 'Your inquiry has been forwarded to our team.',
        });
        return;
      } catch {
        res.status(502).json({
          ok: false,
          delivered: false,
          message: 'Could not deliver the inquiry to the configured webhook endpoint.',
        });
        return;
      }
    }

    // Honest response when no outbound provider is configured
    res.status(503).json({
      ok: false,
      delivered: false,
      configured: false,
      message:
        'Your inquiry passed validation, but outbound email delivery is not configured on this server yet. Connect RESEND_API_KEY + CONTACT_TO_EMAIL or an HTTPS CONTACT_WEBHOOK_URL, or use the email draft button below.',
    });
  });

  if (!isProd) {
    
  // Start Vite in development mode, or when no production build exists.
  const distDir = path.resolve(__dirname, 'dist');
  const productionIndex = path.join(distDir, 'index.html');
  const hasProductionBuild = fs.existsSync(productionIndex);

  if (!isProd || !hasProductionBuild) {
    const { createServer: createViteServer } = await import('vite');

    const vite = await createViteServer({
      server: {
        middlewareMode: true,
      },
      appType: 'spa',
    });

    app.use(vite.middlewares);
  } else {
    app.use(express.static(distDir));

    app.get('*', (_req, res) => {
      res.sendFile(productionIndex);
    });
  }

  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AVENIQ DIGITAL server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
