# Meme Runner website

## Next.js 16 / React 19 / TypeScript

Use Node 22.12+ and a package registry you are authorised to use.
Install with `npm install`, then `npm run dev` (http://localhost:3000).
Do not include registry credentials in source or deployment archives.

`npm run typecheck` checks the app. `npm run build` exports 20 English and
Hindi pages to `out/` and validates links, language, copy and assets.
Use `npm run preview` (Python 3) to serve `out/` at http://127.0.0.1:4173/.
Deploy **only the contents of `out/`** at the root of a static host with
directory-index support. No API, database or runtime Node server is required.

`app/[[...path]]` provides language routing and page metadata. The app renders
React components directly. `content.mjs` holds shared content and configuration.
`public/style.css` and public media are shared by both languages.

## Temporary preview without packages (full working folder only)

`npm run static` and `npm run preview:static` build and serve the separate
`dist/` preview using `site.mjs`, `concerns.mjs` and `public/interact.js`.
This is not a Next.js build. Stop the other preview before using port 4173.
To check the standalone preview, launch a temporary Chrome profile at its URL
with debugging port 19344 and run `node check.mjs`. Never deploy the working
folder, private audio index, player utilities or older archives.

## Before publishing

- The site uses the game name and support email, not a legal publisher name.
  Set `origin` once the public HTTPS address is known (no trailing slash).
  Keep `store` empty until the official listing is live. Update `updated`
  when revising the notices, then rebuild.
- Review both languages with the publisher and counsel. Confirm actual APK
  permissions, backup behaviour, audience, support retention, terms, pricing,
  device requirements, hosting provider, logging policy and any required publisher
  disclosures. A revision date does not imply legal approval.
- Check asset and promotional rights, including the launcher artwork, footage,
  model variants, Sketchfab Standard asset and third-party credits. Confirm
  required notices in the app separately. The web video omits all audio.
- `python3 media.py` and `swift trailer.swift` regenerate assets on macOS
  from the sibling MemeRunner project. Neither is needed to build the site.
- Test the published `/privacy-policy/`, `/support/`, `/data-deletion/` and
  Hindi equivalents over HTTPS before using them in a store listing.
