import { defineEnvVars } from '@sveltejs/kit/env';

/**
 * All variables are read when the server starts (not inlined at build time), so the Docker image
 * stays the same across environments. Every one is optional: the features that need them (contact
 * form, CMS login, newsletter) check for a value and fail with a clear message. Empty strings count
 * as unset, which matches the blank entries in `.env.example`.
 */
const optional = (description: string) => ({
  description,
  schema: (value: string | undefined) => value || undefined,
});

export const variables = defineEnvVars({
  // Contact form (SMTP)
  SMTP_HOST: optional('SMTP server for the contact form; MailDev (127.0.0.1) in development.'),
  SMTP_PORT: optional('SMTP port, defaults to 587.'),
  SMTP_SECURE: optional('`true` for implicit TLS (port 465).'),
  SMTP_USER: optional('SMTP user; leave empty for servers without auth.'),
  SMTP_PASSWORD: optional('SMTP password.'),
  SMTP_FROM: optional('Sender of contact mails, defaults to `Elias Schaut <hi@schaut.dev>`.'),
  SMTP_TO: optional('Recipient of contact mails, defaults to `hi@schaut.dev`.'),

  // Sveltia CMS (GitHub OAuth app)
  GITHUB_OAUTH_CLIENT_ID: optional('Client id of the GitHub OAuth app used by /admin.'),
  GITHUB_OAUTH_CLIENT_SECRET: optional('Client secret of the GitHub OAuth app.'),
  GITHUB_OAUTH_SCOPE: optional('OAuth scope, defaults to `public_repo`.'),
  CMS_ALLOWED_ORIGINS: optional('Comma separated origins allowed to receive the OAuth token.'),

  // Newsletter (Listmonk)
  LISTMONK_URL: optional('Base URL of the Listmonk instance.'),
  LISTMONK_LIST_DE: optional('Listmonk list UUID for German subscribers.'),
  LISTMONK_LIST_EN: optional('Listmonk list UUID for English subscribers.'),
});
