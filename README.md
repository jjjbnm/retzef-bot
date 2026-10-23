# Retzef Bot Website

A small static website with a Discord bot invite and server-side Discord OAuth2 sign-in. Designed for Vercel.

## Deploy on Vercel

1. Import `jjjbnm/retzef-bot` from GitHub in Vercel.
2. Deploy the project. No build command is required; API routes are under `api/`.
3. In Vercel → Project → Settings → Environment Variables, add:
   - `DISCORD_CLIENT_ID` = `1563245882403459143`
   - `DISCORD_CLIENT_SECRET` = your Discord OAuth2 Client Secret (keep it private)
   - `SESSION_SECRET` = a long random secret (at least 32 random bytes)
   - `SITE_URL` = your full deployed URL, for example `https://your-project.vercel.app`
4. In Discord Developer Portal → your application → OAuth2, add this exact redirect URI:
   `https://your-project.vercel.app/api/auth/callback`
   Replace the example host with your actual Vercel domain. It must match `SITE_URL`.
5. Redeploy after setting environment variables.

The OAuth flow requests only `identify`, uses a random state value, exchanges the authorization code on the server, and stores a signed HttpOnly session cookie. OAuth tokens are not sent to browser JavaScript.

## Bot invite

The Add Bot link uses application ID `1563245882403459143` and currently requests Administrator permission (`permissions=8`), matching the existing setup request. Administrator is very broad; before inviting the bot to servers you do not own, consider generating a least-privilege invite from Discord's URL Generator instead.

## Important

- Never commit the Discord Client Secret, bot token, or session secret.
- Do not deploy until the environment variables and OAuth redirect URI are configured.
- OAuth sign-in connects the user's Discord identity; it does not by itself grant permission to manage their servers.
