# Red Zorix Oil Trading LLC: Website

Corporate website for **RED ZORIX OIL TRADING LLC**, Dubai, United Arab Emirates.
Brand line: ENERGY · TRADE · PARTNERSHIP. Slogan: OIL FOR MONEY.

Built with React, Vite, JavaScript and Lucide React icons. No paid libraries or services.

## Pages

| Route | Page |
| --- | --- |
| `/` | Home |
| `/about` | About Red Zorix |
| `/products` | Products |
| `/services` | Trading Services |
| `/transaction-process` | Transaction Process |
| `/verification-risk` | Verification & Risk Management |
| `/buyer-enquiry` | Buyer Enquiry |
| `/supplier-enquiry` | Supplier Enquiry |
| `/contact` | Contact |

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev       # development server
npm run build     # production build into dist/
npm run preview   # serve the production build locally
```

## Project structure

```
red-zorix/
  package.json
  index.html
  vite.config.js
  .gitignore
  README.md
  public/
    favicon.svg
    robots.txt
    _redirects          # Cloudflare Pages: serve index.html for all routes
  src/
    main.jsx
    App.jsx
    routes.js           # navigation, page titles and meta descriptions
    styles.css
    lib/router.jsx      # small client-side router and Link component
    data/content.js     # all copy: products, services, process, verification
    assets/logo.svg
    components/         # Header, Footer, PageHero, EnquiryForm
    pages/              # one component per page
```

## Enquiry forms

There is no backend. Submitting either enquiry form opens the visitor's own email
client with the enquiry prepared and addressed to `info@redzorix.com`. Nothing is
stored, sent or logged by the website itself.

If you later add a backend or form service, replace the `handleSubmit` function in
`src/components/EnquiryForm.jsx` and update the wording on the forms so that it
matches what actually happens to the data.

## Editing content

Almost all wording lives in `src/data/content.js`. Product availability, services and
verification wording should stay conservative: do not add statistics, guaranteed
availability, buyers, suppliers, refinery mandates or credentials that have not been
verified.

To change contact details, edit the `COMPANY` object in `src/data/content.js`.
Do not add a phone number or office address until it has been verified.

## Images

The site uses an illustrated SVG graphic rather than stock photography, so it does not
depend on third-party image rights. To add professional oil-industry photography, place
licensed images in `src/assets/` and reference them from the relevant page component.
Optimise them first (WebP or AVIF, roughly 1600 px wide).

## Deploy to GitHub

1. Create a new repository on GitHub named `Red-Zorix-Oil-Trading-` (or your chosen name).
2. Unzip the project and open a terminal in the `red-zorix` folder.
3. Run:

```bash
git init
git add .
git commit -m "Initial Red Zorix website"
git branch -M main
git remote add origin https://github.com/<your-account>/Red-Zorix-Oil-Trading-.git
git push -u origin main
```

## Deploy to Cloudflare Pages

1. In the Cloudflare dashboard, go to **Workers & Pages → Create → Pages → Connect to Git**.
2. Select the GitHub repository.
3. Use these build settings:

| Setting | Value |
| --- | --- |
| Framework preset | None (or Vite) |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | `/` |

4. Under **Environment variables**, add `NODE_VERSION` = `20`.
5. Save and deploy.
6. Under **Custom domains**, add `redzorix.com` (and `www` if wanted) and follow the DNS prompts.

Every push to `main` will redeploy automatically. `public/_redirects` ensures that direct
links such as `/buyer-enquiry` load correctly.

## Checklist before going live

- Confirm the company name, licence details and contact address against official records.
- Confirm the email mailbox `info@redzorix.com` is monitored.
- Review all wording with legal counsel, particularly the role description and disclaimers.
- Check the site on a phone and a desktop browser.
- Test both enquiry forms with your own email client.
