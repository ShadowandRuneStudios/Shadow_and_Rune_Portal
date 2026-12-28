# AGENTS.md — Shadow and Rune Studios Workspace Contract

All automated agents (including Google Antigravity) operating in this repository must follow these rules before modifying any file.

## 1. Legal Entity & Official Mailboxes
- **Entity:** Shadow and Rune Studios, LLC (Utah)
- **Statutory & Signal Mailboxes:** `Shadow@shadowandrunestudios.com`, `nhavaria@shadowandrunestudios.com`
- Preserve official studio copyright footers on all public-facing pages.

## 2. Cosaint-Bthal Standing-Wave Lock (Security & Lore Protection)
- **Zero Lore Leakage:** Never expose unpublished manuscript text or lore from `USCO_Clean_Deposits`.
- **Zero Client Secrets:** Never embed API keys, credentials, or internal studio directory structures in client-side code.
- **Strict CSP:** Preserve the hardened Content Security Policy (`default-src 'self'`) in `Index.html`.
- **Input & XSS Sanitization:** Preserve the Ogham `sanitizeInput` formula-injection stripper (`^[=+\-@]+`) and `escapeHtml` XSS filtering on all form inputs.

## 3. Coding Hygiene & Linguistic Constraints
- **Naming Hygiene:** Use underscores (`_`) only—no spaces in filenames or identifiers.
- **Native Bedrock Only:** Write clean, modular native HTML, CSS, and JavaScript with strict error handling. Do not add external CDNs, tracking scripts, or bloated third-party frameworks.
- **Sacred Typography:** Preserve double chevrons (`«` `»`) where used for Mother Shadow and Father Rune.

## 4. Visual Architecture (Aeterna-Noir / Celtic Acoustic Sanctuary)
- Maintain high-contrast dark mode geometry using the studio CSS palette:
  - `--noir-deep: #0D0D0D`
  - `--siren-silk: #0F1A24`
  - `--star-sapphire: #7B2CBF`
  - `--emerald-pulse: #10B981`
  - `--acoustic-bronze: #CD7F32`
  - `--blood-moon: #8B0000`
  - `--rune-silver: #C0C0C0`
- Avoid bright pastels, hot pink, or corporate stock aesthetics.

## 5. Bedrock & Hearth Dispatch Integrity
- Preserve the PWA service worker cache bedrock if present.
- Preserve the existing `Hearth_Dispatch_Subscribers` Google Apps Script webhook endpoint placeholder, email regex validation, and deduplication logic.
- Always start edits from the existing hardened `Index.html` baseline rather than generating a blank replacement file.

## 6. Landing Page Flow, Moon Glass Portals & Sensory Navigation Lock
- **The Negative First:** On `public/index.html`, the landing page must always flow strictly as **Main Banner -> Navigation Menu -> The Negative Introduction -> Clickable World / Studio Portals -> remaining sections**. The Negative introduction (`#the_negative_intro`) always sits first below the banner and navigation menu.
- **Clickable Moon Glass Portals Only:** World and studio entryways must remain full-frame clickable Moon Glass portals (each entire frame wrapped in an `<a>` tag linking to its world/studio destination) styled with Obsidian Black (`#000000`) glass depth, Rune Silver (`#E0E1DD`) outer rim, subtle Acoustic Bronze (`#CD7F32`) inner hairline bevel, and calm Astral Violet (`#5B3E7A`) / realm-accent ambient luminance transitions on hover/focus (no flat rectangular cards, no jarring scale jumps, and no rapid flashing).
- **Sticky-Nav Scroll Clearance (Sensory Priority):** Never remove `scroll-padding-top` on `html`, `scroll-margin-top` on `section[id]` (and portal/article anchor targets), or the live sticky-header height synchronization (`header height + 28px` breathing room). Always respect `@media (prefers-reduced-motion: reduce)` and avoid conflicting custom JS scroll offsets.

