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
