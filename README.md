# ONOMARK Brand Check — Figma plugin

Check the brand name you are designing against live trademarks in the
**United States and Canada**, without leaving Figma: verdict
(`conflict` / `high_risk` / `review` / `clear`), up to 10 explained matches
(owner, classes, status, similarity), credits charged and remaining balance.

Powered by the [ONOMARK API](https://onomark.com/developers/). The plugin is
free; each check consumes credits from **your own** ONOMARK account with the
API key you paste in the plugin's Settings (stored only in Figma's local
storage on your device).

- Get a key (25 free trial credits, no card): https://onomark.com/developers/panel/
- Support: support@onomark.com

## What it does

- Type the name, or select a text layer and press **Use selected text as the name**.
- Pick the registers (US, Canada, or both) and press **Check this name**.
- Optional: export the selected frame/layer/logo as a PNG (preview + download).
  The ONOMARK check is name-based; the exported logo pairs with the full
  report at onomark.com.
- Errors are explicit: invalid key (401), insufficient credits (402),
  revoked key (403), rate limit (429), and source unavailable (502 — the
  charge is fully refunded).

A trademark name check costs **100 credits** (50 at higher monthly volume).
The 25 free trial credits cover the API's validation endpoints; a credit
pack is needed for trademark checks.

## Run it locally (no build needed to try it)

The repo ships the built files (`code.js`, `ui.html`) next to the sources.

1. Open the **Figma desktop app**.
2. Menu **Plugins → Development → Import plugin from manifest…**
3. Choose this folder's `manifest.json`.
4. Open any Figma Design file and run **Plugins → Development → ONOMARK Brand Check**.
5. Open **Settings** inside the plugin, paste your `onmk_…` key, save it, and run a check
   (try `NIKE` to see a conflict verdict, or an invented name for a clear one).

## Develop

```bash
npm install
npm run build   # tsc compiles src/code.ts -> code.js and copies src/ui.html -> ui.html
```

- `src/code.ts` — main thread: UI window, selection reading, PNG export,
  `figma.clientStorage` for the key, external links via `figma.openExternal`.
- `src/ui.html` — the whole UI in one file (Figma requires a single HTML file):
  the API call (`POST /v1/trademarks/search` on the ONOMARK gateway with the
  `x-api-key` header), verdict and match rendering, error mapping.
- `manifest.json` — `documentAccess: "dynamic-page"` (required for new plugins)
  and `networkAccess` restricted to the single ONOMARK gateway path.
  Nothing else is reachable from the plugin.

## Publish to the Figma Community (account step — not done yet)

Publishing requires Xavier's Figma account; see **LISTING.md** for the exact
step-by-step and the ready-to-paste listing copy and assets.

## License

MIT. The API itself is a paid service under the
[ONOMARK Terms of Service](https://onomark.com/terms/).
