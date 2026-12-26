# Web D3 Tech website

React, TypeScript, and Vite website for Web D3 Tech. The site is prepared for static hosting. It is not published or deployed.

The home hero uses a Three.js architectural sculpture to represent connected business systems. It is conceptual artwork, not a screenshot of a client product. The scene renders on demand, respects reduced motion, and has an HTML/CSS fallback when WebGL is unavailable.

**To view it on Windows:** double-click `start-website.cmd`. Keep the command window open while browsing. Opening the source `index.html` directly with a `file://` URL cannot run the React application.

## Run locally

```bash
npm install
npm run dev
```

## Check and build

```bash
npm run lint
npm run typecheck
npm run build
npm run smoke
```

`npm run smoke` uses the local Microsoft Edge installation and checks all seven routes at 320, 375, 390, 768, 1024, 1440, and 1920 px. It also writes `smoke-mobile.png` and `smoke-desktop.png` for visual inspection.

## Deploy

1. Obtain owner approval for the final design, content, images, and contact configuration.
2. Configure the verified production domain as `VITE_SITE_URL` (including `https://`). This enables canonical URLs and generates `dist/sitemap.xml` during the build.
3. Configure the real enquiry service as described below, or keep online submission disabled.
4. Run `npm run build` and deploy the `dist/` folder to a static host.
5. Configure the host to serve `index.html` for unknown page paths so direct route navigation works. `public/_redirects` provides this rule for hosts that support it; use the equivalent rule elsewhere.
6. Add the verified production sitemap location to `robots.txt` after the domain is known.

## Contact form

Copy `.env.example` to `.env.local` and set `VITE_ENQUIRY_ENDPOINT` to an approved endpoint that accepts a JSON `POST` and returns a 2xx response **only when delivery is confirmed**. The frontend shows success only after that response. Without an endpoint, the button is disabled and the page explains that online submission is unavailable.

The endpoint must validate fields on the server, reject the honeypot `website` field, rate limit submissions, protect against unsafe input, and securely deliver and retain only necessary enquiry data. Do not put API secrets in `VITE_` variables: Vite embeds them in the public bundle. Update the privacy policy with the actual provider and retention details before enabling the service.

Verified email, phone, social links, domain, and logo paths are centralized in [`src/config/company.ts`](src/config/company.ts). Empty values are hidden from the public interface. The site currently has no confirmed contact details.

## Branding

Place the original approved logo files in `public/assets/branding/`:

- `logo-light.webp` for dark backgrounds
- `logo-dark.webp` for light backgrounds
- `logo-icon.webp` for compact branding and social preview
- `favicon.webp` for the browser icon

Then set their public paths in `src/config/company.ts`. The current company-name text is a temporary readable fallback because no official logo files were supplied. Do not recolor or recreate the supplied artwork. If trimming transparent padding, preserve the logo itself.

## Projects and screenshots

The portfolio currently contains 20 optimized WebP screenshots supplied by the owner. Four completed-work entries appear in Selected Work: Thiru Foods website, Thiru Foods ERP, road transport and logistics management, and Craftic Creator. AARA Interior Architecture, Vibe Gaming, Job Automation, Forge AI, DUSA court booking, and DUSA owner analytics are shown separately as concepts or prototypes because delivery status was not confirmed.

The logistics sign-in and customer account screenshots were not imported because they display credentials or identifiable account information. Only the owner overview and reports screens are included for that project.

The DUSA sign-in screenshot was not imported because it displays demonstration login credentials. The included DUSA dashboard and reports explicitly identify their figures as fictional demonstration data.

To publish a project, confirm that the screenshot is genuine, sanitize any customer data, obtain client publication permission, save an optimized WebP image in the matching folder, and add its `/assets/projects/...` path and meaningful alt text to the project's `screenshots` array. Set `publicationApproved: true` only after approval. You can convert a safe screenshot with `node scripts/optimize-project-image.mjs <source-image> <output.webp>`. This command converts the format; it does not redact sensitive information. Completed projects appear in Selected Work; approved concept prototypes appear in Solution Concepts. Planned work is never shown as completed work. Clicking an image opens the full-size accessible lightbox.

## Content updates

- Services: `src/data/services.ts`
- Business solutions: `src/data/solutions.ts`
- Industries: `src/data/industries.ts`
- Development process: `src/data/process.ts`
- FAQs: `src/data/faqs.ts`
- Company and contact details: `src/config/company.ts`

Technology names are intentionally absent from the public UI until the company confirms actual expertise. Client logos and testimonials are also absent because none were supplied or approved.

## Remaining launch inputs

- Official horizontal light and dark logos, monogram/icon, and favicon.
- Optional approved prototype screenshots for Airind, Vive Gaming Center, DUSA membership CRM, and Vidhu's Kitchen. These remain unpublished.
- Confirm whether AARA, Vibe Gaming, Job Automation, Forge AI, DUSA booking, and DUSA owner analytics should remain labeled as concepts/prototypes.
- Verify any separate client publication permissions before deploying the portfolio publicly.
- Verified business email, phone, WhatsApp, LinkedIn, and GitHub details if those channels should appear.
- Approved enquiry endpoint and its privacy/retention details. Required variable: `VITE_ENQUIRY_ENDPOINT`.
- Verified production domain. Required for canonical URLs and sitemap: `VITE_SITE_URL`.
- Confirmed technology expertise list, if a technology grid should be published.
- Final owner approval before publishing or deploying.
