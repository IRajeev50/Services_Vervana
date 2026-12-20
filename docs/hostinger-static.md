# Putting services.vervana.in on Hostinger (File Manager hosting)

The file to upload is **services-vervana-static.zip**. It is the finished website: plain
HTML, CSS, JavaScript, images and 3D files, plus a small PHP script for the contact form.
No Node.js is needed.

## Upload

1. hPanel → **Files → File Manager** → open `public_html/services`
   (the folder for services.vervana.in). Don't touch anything in `public_html` itself:
   that is the main vervana.in site.
2. **Empty `public_html/services` first.** Delete everything from the earlier upload
   (`docs`, `public`, `scripts`, `src`, `services-vervana-hostinger`, `default.php`,
   the `.md` and `.json` files and so on).
3. Upload `services-vervana-static.zip` into `public_html/services`, right-click it →
   **Extract**, extract into the same folder, then delete the zip.
4. Check that `index.html`, `.htaccess` and the `api`, `_next`, `images`, `models` folders
   sit directly in `public_html/services`, not inside another folder. (`.htaccess` is
   hidden; turn on "Show hidden files" in File Manager settings to see it.)
5. Open https://services.vervana.in.

## Contact form email

The form sends to **vervanaservices@gmail.com** using `api/enquiry.php`.

- It sends *from* `no-reply@vervana.in`. Create that mailbox in hPanel → **Emails**
  (or change `FROM_EMAIL` at the top of `api/enquiry.php` to an address you already
  have on vervana.in). Mail sent "from" a Gmail address would be marked as spam.
- Hostinger allows about 10 emails a minute / 100 a day from PHP, plenty for enquiries.
- After upload, send a test enquiry from the Contact page and check the Gmail inbox
  (and its Spam folder the first time).

## Updating later

On a computer with the code: `npm install`, then `npm run build:static`. It makes a new
`services-vervana-static.zip`; empty the folder and upload it the same way.
