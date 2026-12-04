---
phase: "01"
slug: "01-leadership-team-redesign"
status: approved
created: "2026-12-04"
---

# Phase 01 — Leadership Team Page Design Contract

## Scope and Visual Direction

- Refresh only `/leadership-team` and its page-specific components and styles.
- Use a premium editorial hero with the exact heading “Leadership that inspires excellence.” and supplied supporting copy.
- Use the existing campus entrance photograph for the hero. The available leadership frame is a silhouette group image, not a verified leadership portrait; do not use it to identify any individual.
- Present the existing verified Director profile as a balanced, large feature card. Retain the `MA` monogram unless an authentic individual portrait is provided.
- Keep the existing educator group image in the educator section; do not represent it as a portrait of the Director.
- Preserve existing biographies, metrics, pillars, school facts, and calls to action. Do not invent members, qualifications, titles, or achievements.
- Use a clean, editorial composition with navy, white, and ice-white surfaces; use cyan, sky, golden yellow, and olive accents sparingly.
- Keep the existing shared navbar and root-layout footer unchanged and rendered once.

## Design and Interaction Contract

- Use the existing Plus Jakarta Sans font and page-local CSS module conventions.
- Keep large, legible headings, a readable content width, generous section spacing, and consistent image frames.
- Use responsive two-column layouts where useful; stack sections and controls cleanly on mobile with no horizontal overflow.
- Apply restrained hover lift and image scale only for hover-capable pointers. Cards must not hide information or require hover.
- Use transform/opacity scroll reveals with staggered card entrance. Respect `prefers-reduced-motion` and keep content visible without JavaScript.
- Use Next.js `Image` for local photos, stable image ratios, descriptive alternative text, and lazy loading below the fold.
- Maintain keyboard-visible focus and semantic section landmarks.

## Strict UI Palette

Use only `#1C2D43`, `#20709C`, `#2EB0D7`, `#95D3E8`, `#C3C431`, `#57752E`, `#EAF5F8`, and `#FFFFFF` for UI colors. Preserve natural photographic colors.

## Acceptance

- [ ] Hero text matches the supplied copy and an existing authentic school photograph is shown.
- [ ] Every pre-existing leadership profile, designation, biography, metric, school fact, and educator section remains present.
- [ ] No fabricated profile, portrait, qualification, title, or achievement appears.
- [ ] Profile presentation has consistent dimensions, readable hierarchy, responsive behavior, and pointer-only hover feedback.
- [ ] Scroll reveals and hover transitions are reduced-motion-aware and do not cause horizontal overflow at 390px.
- [ ] The shared navbar and Life of SAM footer remain untouched and appear once.
- [ ] Changes to application code remain confined to `/leadership-team` and page-specific resources.

## Approval

Approved by the user-provided implementation brief on 2026-12-04.
