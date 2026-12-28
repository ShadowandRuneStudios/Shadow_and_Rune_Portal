# AGENTS.md — Shadow and Rune Studios Workspace Contract

All automated agents (including Google Antigravity) operating in this repository must follow these rules before modifying any file.

## 1. Legal Entity & Official Mailboxes
- **Entity:** Shadow and Rune Studios, LLC
- **Statutory & Signal Mailboxes:** `Shadow@shadowandrunestudios.com`, `nhavaria@shadowandrunestudios.com` (hosted on `/contact/`; do not list raw email addresses in the footer nav).
- **Public Footer Standard:** Display `&copy; 2026 Shadow and Rune Studios, LLC. All Rights Reserved.` without `(Utah)`, keep the footer compact, and link to `/contact/` rather than raw `mailto:` addresses.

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
- **Crisp Typography (No Blurry Serifs):** Avoid `-webkit-font-smoothing: antialiased` thinning on dark obsidian backgrounds; use `Cormorant Garamond` weight `500` for body copy, `Cinzel` weight `600` for mirror/card titles (reserving `Cinzel Decorative` for large `h1` hero headings), and `vector-effect: non-scaling-stroke` on arch SVGs.
- **Compact Chrome:** Keep both the top header/banner and footer compact without excess vertical blank space.
- Avoid bright pastels, hot pink, or corporate stock aesthetics.

## 5. Bedrock & Hearth Dispatch Integrity
- Preserve the PWA service worker cache bedrock if present.
- Preserve the existing `Hearth_Dispatch_Subscribers` Google Apps Script webhook endpoint placeholder, email regex validation, and deduplication logic.
- Always start edits from the existing hardened `Index.html` baseline rather than generating a blank replacement file.

## 6. Landing Page Flow, Four Moon Glass Mirrors & Sensory Navigation Lock
- **The Negative First:** On `public/index.html`, the landing page must always flow strictly as **Main Banner -> Navigation Menu -> The Negative Introduction -> Four Clickable Tall Arched Moon Glass Portals -> Hearth Dispatch & Compact Footer**. The Negative introduction (`#the_negative_intro`) always sits first directly below the main banner and navigation menu.
- **Four Bespoke Tall Arched Moon Glass Mirrors (Dedicated Free Pages):** The four primary studio entryways must remain a balanced 4-column desktop (2×2 mobile) gallery of tall arched clickable Moon Glass mirrors (`<a class="moon-glass-portal">`)—never generic flat rectangles—each navigating to its own free static GitHub Pages route:
  1. **The Kintsugi Cradle** — *Stories & Productions* -> `/stories/` (weathered Acoustic Bronze `#CD7F32` + Mykora Verdigris `#3E6B5C` heartwood arch with molten-gold kintsugi seam accents)
  2. **The Bismuth Lattice** — *Games & Interactive* -> `/games/` (sharp stair-step geometric obsidian + iridescent bismuth-silver + Astral Violet `#5B3E7A` hopper-crystal arch)
  3. **The Strung Lyre** — *Music & Sound* -> `/music/` (sleek tensioned Rune Silver `#E0E1DD` + Acoustic Bronze `#CD7F32` arch with five fine taut vertical string-lines converging at the crown)
  4. **The Senaphene Shutter** — *Merch & Magic* -> `/merch-magic/` (hexagonal dark graphene-slate + selenium-silver optical aperture arch with subtle starless crimson `#8B1E24` and amber darkroom glow)
- **Kýran Glyph Slots & Zero Nordic Runes:** Every tall arched mirror must preserve its dedicated inline SVG keystone & upper-shoulder Kýran glyph engraving slot (`data-kyran-glyph-slot="kintsugi-cradle"`, `"bismuth-lattice"`, `"strung-lyre"`, `"senaphene-shutter"`). **STRICT RULE:** Never use Nordic, Elder Futhark, or generic Viking runes anywhere on the site as placeholders or decoration.
- **Calm Sensory Transitions:** Mirror hover/focus transitions must remain smooth inner glass luminance and gentle frame-glow shifts only—no jarring bounce, rapid flashing, or aggressive scale jumps.
- **Sticky-Nav Scroll Clearance (Sensory Priority):** Never remove `scroll-padding-top` on `html`, `scroll-margin-top` on every `section[id]` (header height + `28px` breathing room), direct plain-language wing links (`Stories`, `Games`, `Music`, `Merch & Magic`, `Contact -> /contact/`), or the live sticky-header height synchronization in `public/js/hearth_dispatch.js`. Always honor `@media (prefers-reduced-motion: reduce)` and avoid conflicting custom JS scroll offsets.



