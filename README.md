# New Year's Kiss Page ✨💋


A cute, mobile-friendly static page asking your girlfriend to be your New Year's kiss—with custom kawaii cat illustrations, bespoke SVGs, an interactive wax-seal envelope, a playful dodging "No" button, a live countdown, celebratory fireworks, and an Official Midnight Kiss Ticket.

## Personalize in 10 Seconds

Open `script.js` and edit the `CONFIG` block at the very top:

```js
const CONFIG = {
  herName: "",            // e.g. "Maya"
  yourName: "",           // e.g. "Alex"
  celebrationNote: "",    // optional custom message after she says Yes
  passcode: "",           // optional secret word/date to lock the page (e.g. "0514")
  passcodeHint: "Enter our secret word to open your New Year note.",
};
```

## Preview Locally

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploy From a Private GitHub Repository (Free)

Because this is a pure static site (no build step required), you can keep your GitHub repo **Private** and deploy for free on any of these:

1. **Cloudflare Pages (Recommended — Free with Private GitHub Repos)**
   - Push this folder to a **Private** repo on GitHub.
   - Go to Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
   - Select your private repo, leave Build command empty, set Build output directory to `/`, and click **Save and Deploy**.
2. **Vercel or Netlify (Also Free with Private GitHub Repos)**
   - Import your private GitHub repo, leave the build command blank (publish directory `.`), and deploy.
3. **GitHub Pages**
   - On **GitHub Free**, GitHub Pages only works on **Public** repos.
   - On **GitHub Pro** ($4/mo, or free with the GitHub Student Developer Pack), you can enable **Settings → Pages** directly on a **Private** repo.

### Extra Privacy Tips
- This project already includes `<meta name="robots" content="noindex, nofollow, noarchive">` and `robots.txt` so search engines won't index it.
- Set `CONFIG.passcode` in `script.js` (for example, an inside joke or anniversary date) if you want only her to be able to open the note even if someone ever saw the link.
