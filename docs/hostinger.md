# Putting the site on Hostinger

This site is a Next.js app. It needs Hostinger's **Node.js Web App** hosting
(hPanel → Websites → Add website → Node.js Web App). Plain file-manager hosting
can't run it.

## 1. Upload

1. In hPanel, open **Add website → Node.js Web App** and choose **Upload your website files**.
2. Upload `services-vervana-hostinger.zip`. `package.json` is at the top level of the zip;
   there is no `node_modules` folder (Hostinger installs it).
3. Settings Hostinger asks for:
   - Framework: **Next.js** (it usually detects this).
   - Node.js version: **22** (or 24). Not 18.
   - Build command: `npm run build`
   - Start command: `npm start`
   - Output directory: leave the default (`.next`).
4. Domain: `services.vervana.in`.

## 2. Environment variables (hPanel → the app → Environment variables)

| Name | Value |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://services.vervana.in` |
| `ENQUIRY_TO_EMAIL` | `vervanaservices@gmail.com` |
| `ENQUIRY_FROM_EMAIL` | A sender on a domain verified in Resend, e.g. `Vervana <enquiries@services.vervana.in>` |
| `RESEND_API_KEY` | From resend.com (free plan is enough) |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Optional, e.g. `91XXXXXXXXXX` |
| `LEADS_SHEET_WEBHOOK_URL` | Optional |
| `NEXT_PUBLIC_GA_ID` | Optional |

Without `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL` and `ENQUIRY_FROM_EMAIL`, the enquiry form
still says "sent" to visitors, but no email arrives. Set them before launch, then
redeploy so the `NEXT_PUBLIC_` values are built in.

## 3. Check after deploy

- Home page loads, the fruit ring turns as you scroll.
- `/contact`: send a test enquiry and confirm it reaches vervanaservices@gmail.com.
- Delivery map shows on the home page.

## Updating later

Rebuild the zip from the `main` branch on GitHub (without `node_modules`, `.next`,
`screenshots` and `assets-src`) and upload it again, or connect the GitHub repo in
hPanel if your plan offers that.
