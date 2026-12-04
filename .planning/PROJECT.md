# Sri Aurobindo Mira Universal School Website

## What This Is

The Sri Aurobindo Mira Universal School website presents the school, its campus, student life, academics, and practical information to current and prospective families. The active work modernizes the existing leadership page while preserving verified information, the website identity, and shared navigation and footer.

## Core Value

Present the school's verified leadership and educators in a clear, polished, and trustworthy experience.

## Requirements

### Validated

- ✓ The existing Next.js website has a dedicated `/leadership-team` route and page-specific leadership components.
- ✓ The website provides shared navigation, a contact route, school imagery, and a Life of SAM footer component.

### Active

- [ ] Redesign `/leadership-team` with an editorial hero, consistent leadership presentation, premium image treatment, and polished page rhythm.
- [ ] Preserve all existing leadership names, designations, biographies, and verified school information; do not invent profiles or claims.
- [ ] Use existing school imagery; do not present a group photo as an individual leader portrait.
- [ ] Preserve the shared navigation and Life of SAM footer without modifying shared components or other routes.
- [ ] Ensure responsive layouts, accessible interactions, reduced-motion support, and no horizontal overflow.

### Out of Scope

- Changes to any route other than `/leadership-team` — the active work is explicitly page-scoped.
- Changes to the global navbar, shared footer, global styles, or design tokens — existing site-wide behavior and identity must remain intact.
- Publishing unverified leadership portraits, qualifications, titles, achievements, or other factual claims — these details must not be invented.
- Backend, API, or dependency changes — the requested page can be implemented with existing project capabilities.
- The `/transport` refresh remains a later, separate Phase 2.

## Context

- The project is an existing Next.js application using React, TypeScript, Tailwind CSS, and CSS modules.
- The active route is implemented in `app/leadership-team/page.tsx`; page-specific components and styles are under `components/leadership-team/`.
- The existing route content identifies one leader, Er. M.C. Abilash (Director), and includes an educator group photograph. No named individual portrait asset is present in the current public image inventory.
- The `/life-of-sam` experience uses a dedicated footer component in `components/life-of-sam/LifeOfSamFooter.tsx`; reuse it unchanged.

## Constraints

- **Scope**: Limit application-code changes to `/leadership-team` and its necessary page-specific components, styles, or assets.
- **Brand**: Use only the specified school palette for UI elements; preserve natural photo colors.
- **Compatibility**: Use the existing Next.js, React, TypeScript, styling, routing, and asset conventions.
- **Accuracy**: Preserve existing leadership information and do not invent names, portraits, credentials, or achievements.
- **Motion and accessibility**: Respect `prefers-reduced-motion`, use semantic HTML, and avoid touch-device hover traps.

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Modernize the existing leadership page while following the supplied design brief | The requested outcome is a focused visual refresh, not a separate website | — In progress |
| Reuse the Life of SAM footer and existing shared navbar unchanged | Preserves shared site chrome and avoids regressions to other routes | — Pending |
| Use existing school imagery and retain the monogram when no individual portrait is available | Avoids misidentifying educators or inventing a leader portrait | — In progress |
| Use the existing project framework and available school assets before adding dependencies or imagery | Minimizes scope and preserves established conventions | — Pending |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition**:
1. Requirements invalidated? Move to Out of Scope with reason.
2. Requirements validated? Move to Validated with phase reference.
3. New requirements emerged? Add to Active.
4. Decisions to log? Add to Key Decisions.
5. Confirm that "What This Is" still accurately describes the project.

**After each milestone**:
1. Review all sections.
2. Confirm Core Value remains the right priority.
3. Audit Out of Scope and its reasons.
4. Update Context with current state and feedback.

---
*Last updated: 2026-12-02 after initialization*
