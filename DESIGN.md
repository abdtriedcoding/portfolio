---
name: Abdullah — Portfolio
description: A pale colour-field editorial portfolio: a name on paper, ruled section links, and a fast path to the full record.
colors:
  paper: "#e8e6f0"
  paperdeep: "#DBD7E7"
  ink: "#17161c"
  muted: "#57546a"
  line: "#b6b1c9"
  cobalt: "#2b36e0"
  cobaltdeep: "#1E27A8"
  coral: "#f26443"
typography:
  display:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "clamp(3.6rem, 8vw, 6rem)"
    fontWeight: 400
    lineHeight: 0.9
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Archivo, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
    letterSpacing: "0em"
  label:
    fontFamily: "Archivo, Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0em"
rounded:
  none: "0px"
spacing:
  measure: "68ch"
  sheet: "1120px"
components:
  wordmark-rule:
    backgroundColor: "{colors.cobalt}"
    rounded: "{rounded.none}"
    height: "2px"
    width: "5rem"
  editorial-link:
    backgroundColor: "transparent"
    textColor: "{colors.cobalt}"
    rounded: "{rounded.none}"
  nav-row:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.75rem 0"
---

# Design System: Abdullah — Portfolio

## Overview

**Creative North Star: "The Ruled Colour Field"**

A pale silver-lilac sheet carries one short line of cobalt. The homepage is an orientation screen, not a document and not a dashboard: ABDULLAH sits large in Instrument Serif directly on the paper with a 2px cobalt rule under it, one paragraph states the role and the stack, and a ruled list of five section links is the way forward. Everything that proves the work lives behind those links. The density is deliberately low — one message at a time, generous space between blocks, and the only contact links on the home route sit in the footer.

Colour does structural work, never decorative work. Paper, ink, muted and line are the quiet ground and rulering of every page. Cobalt is an accent and state colour: the 2px rule under the name, the role line, the active nav underline and marker pair, inline and contact links, selection, focus, the scrollbar thumb, and the label, underline and arrow of a hovered section row. It never floods a surface. Coral marks the active primary nav item with a small square and still colours the text caret. A cobalt deep step exists in the theme for surfaces that need to recede; the shipped routes do not apply it.

Instrument Serif carries the display and section voices; Archivo carries all body and interface text. The header wordmark reads Portfolio and the footer opens with Full-stack engineer, so the name is stated once on the page. The homepage list rises 8px into place once, from an already-visible default, and only when the visitor has not asked for reduced motion. Full hairline rules, square corners and flat paper do the rest. The result reads as a calm editorial index that gets out of the way of a fast hiring read.

**Key Characteristics:**
- Pale silver-lilac paper ground on every route, never a dark field
- The name sits directly on paper above a 2px cobalt rule; cobalt is an accent for role text, links, active and hover states, selection, focus and scrollbar
- Instrument Serif for display and section voices, Archivo for body and interface; no monospace costume
- Full-width 1px hairline rules divide content; sections are not enclosed cards
- Square corners, flat paper, zero shadows and zero gradients
- A deliberately short homepage: one name, one paragraph, five ruled section links, contact links only in the footer
- One reveal moment for the section list: an 8px rise with no opacity change, authored only when motion is allowed

## Colors

A pale silver-lilac ground with cobalt as a line and state accent, one deeper cobalt step, and coral for the active nav marker and the caret.

### Primary

- **Cobalt** (#2b36e0): the line and state accent. It draws the 2px rule under the name, colours the role line, the active nav link and underline, inline and contact link text, the label, underline and arrow on a hovered section row, the selection highlight, the focus ring, scrollbar thumb, and the thin arrow and tick icons. It does not fill a field.
- **Cobalt Deep** (#1E27A8): the deeper step defined in the theme for cobalt surfaces that need to recede. The shipped routes do not currently apply it; it is available as a tonal anchor, not an active accent.

### Secondary

- **Coral** (#f26443): a small state colour. It is the 6px square marker on the active primary nav item and the caret in inputs and textareas. It never becomes a field, a link or a background.

### Neutral

- **Paper** (#e8e6f0): the page ground on every route — html and body background, section-row rest state, scrollbar track, and text on links inside cobalt states.
- **Paper Deep** (#DBD7E7): the hover tint on register rows in the work index, applied at low alpha so the row shifts without becoming a card.
- **Ink** (#17161c): primary text — headings, body copy at rest, and section-link labels.
- **Muted** (#57546a): secondary text — supporting paragraphs, notes, tags, metadata, and inactive nav items.
- **Line** (#b6b1c9): the structural hairline — full-width section rules, row dividers, and the cobalt link underline's resting translucency is derived from cobalt, not from line.

**The Accent Rule.** Cobalt is a line and state colour, never a filled field: the 2px rule under the name, the role line, active links, selection, focus, scrollbar and the label, underline and arrow of a hovered section row. Its restraint is what makes the accent read.

**The Coral State Rule.** Coral marks the active primary nav item with a 6px square and colours the text caret. It does not become a second accent or a surface.

## Typography

**Display Font:** Instrument Serif (with Georgia, serif fallback)
**Body Font:** Archivo (with Arial, sans-serif fallback)
**Label/Mono Font:** none — small interface text stays in Archivo.

**Character:** Instrument Serif is high-contrast and editorial, set tight with negative tracking in display sizes; Archivo is plain, direct and legible at small sizes. The pairing is the entire type system: serif for voice, sans for everything functional, with no third face introduced to imply technicality.

### Hierarchy

- **Display** (400, clamp(3.6rem, 8vw, 6rem), 0.9 leading, -0.04em): the ABDULLAH hero set directly on paper, followed by a 2px cobalt rule 5rem wide. Subpage h1 uses clamp(3rem, 7vw, 5rem) at 0.95 leading and -0.04em.
- **Headline** (400, 1.5rem → 3rem, ~1.1 leading): section headings, the large section-link labels (2xl at base, 3xl at sm), FAQ questions, and the footer's Full-stack engineer line.
- **Title** (400, 1.25–1.875rem): role and company names, register entry names, subheads such as "Employment record", and the intro paragraph on subpages.
- **Body** (400, 1rem, 1.625 leading): supporting prose in muted, never wider than 68ch (max-w-measure).
- **Label** (400/500, 0.75–0.875rem, normal case and tracking): notes, tags, metadata, inactive nav items and small interface copy in muted or cobalt.

**The Two-Voice Rule.** Instrument Serif owns every display and section voice; Archivo owns all body and interface text, including notes and tags. The pairing is the whole type system — a third face is never introduced to signal technicality.

## Layout

One centered column capped at 1120px (max-w-sheet) with 20px / 32px / 48px gutters at base, sm and lg. The header stacks the Portfolio wordmark and nav on small screens and becomes a single row at sm; the nav scrolls horizontally rather than wrapping. The homepage opens with a short section (2rem vertical padding, 3rem at sm): a two-column grid at lg places the name, cobalt rule and role line on the left and the sentence plus section list on the right, collapsing to one column below lg. Section links are full-width ruled rows with a label on the left and a note plus arrow on the right; the note hides below sm. The footer closes the page with Full-stack engineer on the left, contact links in the middle and location metadata on the right; those are the only contact links on the home route.

Subpages open with a two-column PageHeading (1.15fr / 0.85fr) at lg, then run rule-divided record rows in asymmetric grids — 0.8fr / 1.2fr for employment, 0.3fr / 1fr / 0.7fr for skills, and three columns at lg for tooling. Body copy stays within 68ch. Rhythm is tight inside a row (0.75–1.75rem gaps) and generous between blocks (3–5rem).

**The One-Screen Home Rule.** The homepage is a single orientation screen: a name, one sentence, a ruled list of five section links, and contact in the footer. Evidence lives behind the links, never stacked on the home route.

**The Measure Rule.** Body copy never exceeds 68ch and the sheet never exceeds 1120px; longer lines and wider fields break the reading rhythm.

## Elevation & Depth

Flat by intent: no box-shadow, gradient or glass appears anywhere. Depth comes from the short cobalt rule against paper, full 1px rules, and ink/muted tonal contrast — not from lifts or tonal stacking. There is exactly one authored entrance. Base `.reveal-line` is fully visible with no transform. Under `@media (prefers-reduced-motion: no-preference)` the section rows start at translateY(8px) and animate to translateY(0) over 620ms with cubic-bezier(0.16, 1, 0.3, 1), forwards fill and a 65ms per-row delay from `--i`; opacity is never touched. With reduced motion the rows stay visible and unshifted. State changes are instant: hover and active states apply in one step with no timed transition. Native smooth scrolling on html is browser behaviour, not an authored reveal.

**The Flat Field Rule.** Pages are flat fields separated by rules; depth comes from colour and line weight, never from shadow, lift, gradient or glass.

**The Single Reveal Rule.** The section list rises 8px into place once, from an already-visible default, and only when motion is allowed. Opacity is never animated, and no other element enters, drifts, or staggers.

## Shapes

Square corners throughout — a 0px radius on rules, rows, focus rings and scrollbars. Structure is made from full-width 1px hairlines: top and bottom rules, section borders, the 2px cobalt rule under the name, the 2px cobalt active nav underline and its 6px coral square marker, list ticks drawn as 1px cobalt rules, and the FAQ plus drawn as two 1px cobalt bars. Directional icons are thin inline SVG strokes (1.3–1.4px). Focus is a 2px cobalt outline at 3px offset. Selection is a cobalt field with paper text; the scrollbar thumb is cobalt on a paper track.

**The Full-Rule Rule.** Dividers run the full column width as single 1px hairlines in var(--line). Extra weight comes from the 2px cobalt active underline, never from a card, a shadow, or a thicker container.

**The Square-Corner Rule.** Every corner stays square — rules, rows, focus rings and scrollbars. Radius is 0 everywhere.

## Components

### Buttons / Editorial Links

- **Shape:** square (0px radius), inline text with an underline rather than a filled control.
- **Colour:** cobalt text on the paper field; underline at 32% cobalt at rest, full cobalt on hover, 4px underline offset.
- **States:** underline brightens instantly on hover; 2px cobalt focus outline at 3px offset.

### Primary Navigation

- **Style:** a horizontal row of small Archivo links (0.875rem) in muted; scrolls horizontally on small screens.
- **States:** inactive links carry a transparent 2px bottom border; hover shifts border and text to cobalt and ink in one step. The active page carries `aria-current="page"`, a 6px coral square marker, a 2px cobalt underline and cobalt text, so state is never colour alone.

### Section Links / Nav Rows

- **Shape:** square, full-width ruled rows with a 1px bottom border in line, 0.75rem vertical padding (1rem at sm).
- **Colour:** ink label with a transparent underline at rest, muted note, and an arrow that inherits ink; on hover the label turns cobalt and gains a cobalt underline and the arrow turns cobalt.
- **States:** hover and focus-visible change only the label colour and underline and the arrow colour; the note stays muted, the row does not invert and nothing shifts, so the 1px rules hold position. Focus uses the global 2px cobalt outline at 3px offset. The list reveals once under the reduced-motion gate with an 8px rise only.

### Register Row (work index)

- **Shape:** square, full-width ruled row; 1.5rem vertical padding, three-column grid at sm.
- **Colour:** Instrument Serif name turns cobalt on hover; description and tags in muted; cobalt arrow.
- **States:** low-alpha paper-deep hover tint applied instantly; 2px cobalt focus outline.

### FAQ Disclosure

- **Style:** ruled rows; a cobalt number, Instrument Serif question, and a plus mark drawn as two 1px cobalt bars.
- **States:** the mark rotates 45deg in one step when the row is open; summary keeps a cobalt focus outline and hides the native marker.

### Page Heading

- **Style:** two-column grid at lg (1.15fr / 0.85fr), Instrument Serif h1 clamped 3rem–5rem at -0.04em, Archivo intro in muted capped at 68ch.
- **Behaviour:** static; it sets the rhythm for the record rows below.

### Name And Rule

- **Style:** the signature shape — ABDULLAH in Instrument Serif at clamp(3.6rem, 8vw, 6rem), set directly on paper, followed by a 2px cobalt rule 5rem wide with a 1.5rem gap.
- **Colour:** ink name, cobalt rule, no fill.
- **Behaviour:** static anchor; no field, no hover, no movement.

### Footer

- **Style:** ruled top border, three columns at sm — the Instrument Serif line Full-stack engineer, a row of editorial contact links, and muted location metadata. These are the only contact links on the homepage.
- **States:** links use the editorial-link underline treatment with instant hover and cobalt focus.

## Do's and Don'ts

### Do:

- **Do** keep the pale paper (#e8e6f0) ground on every route and use cobalt (#2b36e0) as a line and state accent: the 2px rule, role text, links, active and hover states, selection, focus and scrollbar; never as a filled field.
- **Do** pair Instrument Serif for display and section voices with Archivo for body and interface text, including notes and tags.
- **Do** divide content with full-width 1px hairlines (var(--line)) and pair the 2px cobalt active nav underline with its 6px coral marker.
- **Do** keep every corner square, every surface flat, and every radius at 0 — no shadows, gradients or glass.
- **Do** keep body copy within 68ch and the centered sheet within 1120px.
- **Do** keep the homepage to one orientation screen: a name, one paragraph, five ruled section links, and contact in the footer.
- **Do** keep contact links in the footer only on the home route; the homepage body has no contact line.
- **Do** keep motion to the single reduced-motion-gated 8px reveal and instant state changes.
- **Do** theme browser surfaces from the palette: cobalt selection with paper text, coral caret and active nav marker, 2px cobalt focus ring, cobalt scrollbar thumb on a paper track.

### Don't:

- **Don't** swap the pale field for a dark ground; this world is a light colour-field editorial, not a drafting sheet.
- **Don't** scatter cobalt across small decorative accents; it is a thin line plus state, and its rarity is the point.
- **Don't** place a cobalt block behind the name; ABDULLAH sits on paper above a 2px cobalt rule.
- **Don't** round rules, rows, focus rings or scrollbars, or introduce card containers to hold content.
- **Don't** add shadows, lifts, gradients or glass to imply depth; rules and colour fields carry depth here.
- **Don't** turn the homepage into a long scrolling stack of sections or a strip of metric cards; evidence belongs on the linked pages.
- **Don't** signal the active nav link by colour alone; keep `aria-current`, the 6px coral square and the 2px cobalt underline.
- **Don't** stack entrance animations or add a second reveal; the section list is the one moving element.
