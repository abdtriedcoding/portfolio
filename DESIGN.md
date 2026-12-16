---
name: Abdullah — Portfolio
description: A warm technical editorial: paper, ink, vermilion accent, ruled index rows and a fast path to the record.
colors:
  paper: "#f2efe7"
  paperdeep: "#e7e2d5"
  ink: "#15140f"
  muted: "#5d594f"
  faint: "#8d8779"
  line: "#d8d2c3"
  linestrong: "#b8b1a0"
  accent: "#e0431a"
  accentstrong: "#bf3410"
  accentsoft: "#f8e2d9"
typography:
  display:
    fontFamily: "Space Grotesk, Arial, sans-serif"
    fontSize: "clamp(3rem, 7.4vw, 6.6rem)"
    fontWeight: 500
    lineHeight: 0.92
    letterSpacing: "-0.05em"
  headline:
    fontFamily: "Space Grotesk, Arial, sans-serif"
    fontSize: "clamp(1.9rem, 3.6vw, 2.8rem)"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.035em"
  body:
    fontFamily: "Inter, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
    letterSpacing: "0em"
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.6875rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.18em"
rounded:
  none: "0px"
spacing:
  measure: "62ch"
  sheet: "1240px"
components:
  header:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    height: "4rem"
  index-row:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "1.75rem 0.75rem"
  primary-button:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "0.75rem 1.25rem"
---

# Design System: Abdullah — Portfolio

## Overview

A warm technical editorial. Off-white paper (#f2efe7) holds near-black ink, one vermilion accent (#e0431a) and full-width hairline rules. A sticky top bar carries the wordmark, four section links and a résumé button. Pages are flat fields divided by 1px rules, with square corners, no shadows and no gradients.

Space Grotesk sets display and section voices, Inter carries body copy and JetBrains Mono carries labels, indexes and stack lists. The homepage is a short orientation screen: a two-line statement, one paragraph, two actions, a compact status rail, and a ruled index of four section links. Evidence lives on /work, /about, /skills and /faqs.

## Colors

- **Paper** (#f2efe7): page ground on every route.
- **Paper Deep** (#e7e2d5): hover tint on index rows and list rows.
- **Ink** (#15140f): headings, body text, primary button fill.
- **Muted** (#5d594f): supporting prose and secondary text.
- **Faint** (#8d8779): mono metadata and indexes.
- **Line** (#d8d2c3): 1px structural rules and row dividers.
- **Accent** (#e0431a): status dot, active nav underline, hero second line, list markers, selection.
- **Accent Strong** (#bf3410): accent text on paper — links, hover labels, statistics, active states.
- **Accent Soft** (#f8e2d9): reserved tint.

## Typography

- **Display:** Space Grotesk, 500 weight, tight tracking. Hero uses clamp(3rem, 7.4vw, 6.6rem) at 0.92 leading. Subpage h1 uses clamp(2.8rem, 7vw, 5.4rem).
- **Body:** Inter, 16px hero paragraph, 13–15px supporting copy, capped at 62ch.
- **Mono:** JetBrains Mono, 11px uppercase labels with 0.18em tracking for eyebrows, indexes, periods, stats labels and stacks.

## Layout

A centered sheet capped at 1240px with 20px / 32px / 48px gutters. The sticky header is 64px tall. The homepage hero is a two-column grid (1.45fr / 0.55fr) at lg; the status rail takes a left hairline. The index list is ruled rows with a mono index, large display label, right-aligned note and an arrow. Subpages open with a two-column PageHeading, then rule-divided records.

## Motion

One orchestrated entrance on the homepage: masked hero lines rise into place, supporting blocks fade up, and index rows stagger 70ms each. All animation is disabled under prefers-reduced-motion. Hover and active states are short 200–300ms color and transform transitions.

## Components

- **Header:** sticky paper bar with bottom rule. Active nav item gets medium ink text and a 2px accent underline at the bar's bottom edge. Mobile shows a Menu button that opens a full-screen paper overlay with numbered links, status, contacts and résumé.
- **Index row:** hairline-bordered row; hover tints the row paper-deep and shifts label, index and arrow to accent-strong.
- **PageHeading:** mono index + label eyebrow, large Space Grotesk title, muted intro on the right, bottom rule.
- **Project record:** name + mono context, summary and right-aligned stack, a three-column stat band with accent-strong display numbers and mono labels, then ruled bullet notes.
- **FAQ disclosure:** ruled rows with mono number, Space Grotesk question and a rotating plus mark.
- **Footer:** three columns — large email link, index links, elsewhere links — plus a mono bottom strip.

## Do's and Don'ts

- Keep the paper ground, ink text and a single vermilion accent on every route.
- Keep rules at 1px in var(--line), corners square, and surfaces flat.
- Use accent-strong for text; use accent for lines, dots and fills behind paper text.
- Keep body copy within 62ch and the sheet within 1240px.
- Keep the homepage short: hero, status rail and four-link index.
- Do not add shadows, gradients, rounded cards or a dark theme.
- Do not add a second accent color.
