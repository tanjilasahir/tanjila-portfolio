# Tanjila Akther, portfolio website

- `/` is the website.
- `/admin` is where the owner edits it. It needs the password saved in Vercel as `ADMIN_PASSWORD` (10 or more characters).

Edits and new pictures are kept in the Vercel Blob store connected to the project, with one backup per day under `backup/`. Until the first save, the website shows the content in `lib/data.js`.

The page template lives at the top of `public/app.js`; `lib/shell.js` is the same template for the server, so change both together.
