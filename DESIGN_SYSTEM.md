# Renewal Corporate Design System

## Reference and intent

Primary visual reference: https://vaital.co.jp/vaital/  
Observed on 2026-08-16 at 1440 × 900 and 375 × 812. The implementation reproduces the reference's editorial rhythm, typographic hierarchy, generous negative space, image-led composition, and calm B2B tone. It does not copy source code, imagery, logos, wording, or brand identifiers.

## Observed principles

- A fixed 28px disclosure bar identifies every company page as an unofficial renewal proposal and links to the site policy. The light desktop header sits below it and compacts to a 60px mobile header.
- The desktop content grid uses approximately 72px side gutters (5vw). Mobile uses 24px.
- The hero fits close to a single viewport and combines a company-specific graphic field with a restrained English preface, a controlled Japanese statement, and two task-oriented actions.
- Desktop hero Japanese typography reaches roughly 60px with generous tracking. Section Japanese headings are around 40px; English labels are around 24px.
- Mobile type scales down deliberately: compact English labels, 32–42px Japanese display type, and controlled manual line breaks.
- Body copy is intentionally narrow. The observed desktop measure is roughly 520–610px with 16px text, 32px line-height, and visible letter spacing.
- Sections use deliberate pacing without making sparse content look artificially long: concise copy, a relevant visual break, then the next statement.
- Adjacent cards share strict geometry, fine borders, and generous interior padding. Full-width contact areas use a dark field and inverted type.
- English and Japanese headings are paired as semantic layers, not decorative duplication.
- Image crops are decisive: portrait crops beside text, wide environmental images, and oversized imagery extending beyond normal text measures.
- Motion is limited to opacity/translate reveals, line growth, image scale, menu transitions, and hover arrows.

## Shared tokens

### Layout

- `--page-gutter`: `clamp(24px, 5vw, 72px)`
- `--content-max`: `1296px`
- `--text-measure`: `38rem`
- `--section-space`: `clamp(72px, 7vw, 104px)`
- `--card-gap`: `clamp(16px, 2.4vw, 32px)`
- Desktop grid: 12 columns; asymmetric 5/7 and 6/6 compositions are preferred.
- Mobile: one column, no horizontal overflow at 375px.

### Typography

- Japanese: optimized Noto Sans JP, with system Japanese sans-serif fallback.
- English: Geist variable sans-serif.
- Hero Japanese: `clamp(2.75rem, 4.65vw, 4.5rem)`, line-height `1.24`, tracking `0.025em`.
- Section Japanese: `clamp(2.125rem, 3.25vw, 3.125rem)`, line-height `1.38`, tracking `0.045em`.
- English label: `clamp(.72rem, 1.2vw, 1rem)`, uppercase, tracking `0.16em`.
- Body: `clamp(.95rem, 1.1vw, 1.05rem)`, line-height `2`, tracking `0.04em`.
- Numeric and product codes use tabular figures where useful.

### Color

- Base palette: white, warm off-white, charcoal, dark navy, muted gray.
- Each company receives one restrained accent derived from its available brand cues or industry context.
- Accent color is limited to rules, labels, buttons, focus states, and distinctive industry graphics.
- Contact and footer surfaces use the company's darkest neutral.

### Lines and surfaces

- Borders: 1px, low-contrast neutral.
- Corners: square by default; subtle 2–8px radius only where required for controls.
- Shadows: avoided. Depth comes from scale, crop, background alternation, and layering.
- Background alternation: white / off-white / dark contact field.

## Core components

- `CorporateHeader`: fixed, brand-led, clear B2B navigation, keyboard-accessible mobile drawer.
- `CorporateHero`: company-specific copy, graphic, proportion, crop, and background treatment.
- `SectionHeading`: English semantic label above a large Japanese heading.
- `FeatureLink`: large bordered navigation row with animated arrow.
- `BusinessCard`: restrained numbered card for services or products supported by a cited source; only navigable cards receive link styling and a visible action label.
- `CompanyTable`: responsive definition list/table for cited corporate facts, contact details, and information date.
- `InformationSources`: visible external sources, retrieval dates, and company-specific pre-publication checks.
- `ContactBlock`: company-specific phone/email/FAX and map/official-site links; unavailable details are stated plainly and no dummy form is shown.
- `CorporateFooter`: company navigation, source/policy links, and compact `非公式リニューアル提案` marker.

## Company-specific visual motifs

- KIT: cable paths, terminal dots, linear routing, copper-red accent.
- Kura Enterprise: construction grid, structural bays, slate and brick-red accent.
- Mitsuwa Denki: precise conduit routes and illuminated nodes, deep blue accent.
- Nihon Denji: cylindrical solenoid geometry and magnetic field rings, indigo accent.
- Haneda Spring: restrained coil and helical line rhythm, steel-blue accent.
- Ohtsuka: research-instrument precision, machining coordinates, oxidized teal accent.
- Jouryoku: landscape bands and organic green fields, forest accent, official imagery where available.
- Art Kensetsu: quiet architectural planes with minimal verified content, earth-gray accent.
- Okano Keikogyo: cut/press/bend/weld process marks, graphite and rust accent.
- Suzuki Living: residential-scale spatial frames, warm sand and ink palette; no fabricated listings.

## Responsive behavior

- Header condenses to 60px with a text-and-line menu button; the disclosure bar remains visible.
- Navigation opens as a full-height company-specific drawer; keyboard focus is trapped inside, Escape closes it, and short landscape viewports can scroll.
- Hero copy wraps with controlled Japanese line breaks and remains inside the viewport down to 320px.
- Split sections stack, but visual order is chosen per company rather than mechanically alternating.
- Tables become definition-list rows with labels above values.
- Buttons maintain at least 44px touch targets.
- All decorative graphics are CSS-based, `aria-hidden`, and nonessential to comprehension.

## Motion and interaction

- Entrance reveal: 500–700ms opacity + 12–24px translate.
- Image/graphic hover: maximum scale 1.02–1.04.
- Link arrow: 6–10px horizontal shift.
- Menu transition: 300–450ms.
- Under `prefers-reduced-motion: reduce`, transitions and smooth scrolling are disabled.

## Accessibility and performance

- Semantic landmarks, heading order, focus-visible outlines, descriptive link text, and sufficient contrast are required.
- Decorative industry graphics are implemented with CSS to avoid falsely presenting generated objects as real products or facilities.
- Real photographs, when used, must come from the corresponding company's official site and use `next/image` with explicit sizing.
- Keep client JavaScript limited to the mobile navigation and small reveal enhancements.
