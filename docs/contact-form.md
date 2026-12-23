# Contact form: lead qualification and spam protection

The Spanish and English pages share the same Astro contact component.
The existing Formspree endpoint is unchanged. The required fields are name,
email, company/project, service and project description. Personal email addresses
are accepted so independent founders can still contact us.

The `_gotcha` field uses Formspree's server-side honeypot filtering.
Native browser validation is useful for visitors but is not a security boundary.
Keep CAPTCHA and spam protection enabled in the Formspree dashboard; mark
unwanted submissions as spam to improve its filtering.

## Optional Cloudflare Turnstile

The widget is rendered only when `PUBLIC_TURNSTILE_SITE_KEY` is set at build time.
Without this variable, the form continues to use its existing Formspree setup.

1. Create a managed Turnstile widget in Cloudflare; allow `neuralcore.dev`
   (and any additional hostnames that serve the site).
2. In GitHub, open Settings → Secrets and variables → Actions → Variables
   and create `PUBLIC_TURNSTILE_SITE_KEY` with the **public site key**.
3. In Formspree, open the NeuralCore contacto form settings and enable CAPTCHA.
   Select Cloudflare Turnstile and enter the matching **secret key**.
   Never commit the secret or expose it through a public environment variable.
4. Coordinate the Formspree switch and GitHub Pages deployment so the live HTML
   and server CAPTCHA configuration match. Run the Deploy to GitHub Pages workflow
   manually after setting the variable.
5. Verify both languages and send an authorized test inquiry; confirm receipt
   and that a missing or invalid CAPTCHA token is rejected by Formspree.
   If rollback is needed, restore the prior Formspree CAPTCHA settings,
   remove the GitHub variable and redeploy.

References:
- https://help.formspree.io/articles/building-your-form/honeypot-spam-filtering/
- https://help.formspree.io/es/articles/form-and-project-settings/protecting-your-forms-with-cloudflare-turnstile

## Local verification

Run `npm test`, `npm run check`, and `npm run build`. Check the generated Spanish
and English HTML for the required fields and hidden honeypot. To preview the
optional widget locally, use a Turnstile test site key; do not submit a test token
to the production Formspree endpoint.

This change does not create a separate AI classifier or guarantee that
human-submitted irrelevant inquiries are blocked.
