# Sri Aurobindo Mira Universal School Website

## What This Is

The Sri Aurobindo Mira Universal School website presents the school, its campus, student life, academics, and practical information to current and prospective families. This work modernizes only the transport page, using the supplied reference while preserving the existing website identity and shared navigation and footer.

## Core Value

Help families understand the school's transport services and safety practices through a clear, trustworthy, and polished page.

## Requirements

### Validated

- ✓ The existing Next.js website has a dedicated `/transport` route and page-specific transport components.
- ✓ The website provides shared navigation, a contact route, school imagery, and a Life of SAM footer component.

### Active

- [ ] Rebuild `/transport` to match the supplied visual reference and school brand.
- [ ] Present transport services, safety, route-planning illustration, guidelines, parent testimonial, and a working contact call to action.
- [ ] Preserve the shared navigation and reuse the exact Life of SAM footer without modifying shared components or other routes.
- [ ] Ensure responsive layouts, accessible interactions, reduced-motion support, and no horizontal overflow.
- [ ] Keep unverified GPS availability visibly conditional rather than stating it as confirmed.

### Out of Scope

- Changes to any route other than `/transport` — the requested work is explicitly page-scoped.
- Changes to the global navbar, shared footer, global styles, or design tokens — existing site-wide behavior and identity must remain intact.
- Publishing actual transport route names, stops, schedules, or GPS capabilities without school verification — these are factual operational details and must not be invented.
- Backend, API, or dependency changes — the requested page can be implemented with existing project capabilities.

## Context

- The project is an existing Next.js application using React, TypeScript, Tailwind CSS, and CSS modules.
- The route is implemented in `app/transport/page.tsx`; page-specific components and styles are under `components/transport/`.
- Existing transport imagery is available under `public/img/transport/`; reuse suitable school assets before considering new assets.
- The transport route currently has its own dark-green visual treatment, which does not match the requested school palette and supplied light-blue reference.
- The `/life-of-sam` experience uses a dedicated footer component in `components/life-of-sam/LifeOfSamFooter.tsx`; reuse it unchanged.
- The requested testimonial copy is supplied by the user. Do not invent attribution or additional parent claims.

## Constraints

- **Scope**: Limit application-code changes to `/transport` and its necessary page-specific components, styles, or assets.
- **Brand**: Use only the specified school palette for UI elements; preserve natural photo colors.
- **Compatibility**: Use the existing Next.js, React, TypeScript, styling, routing, and asset conventions.
- **Accuracy**: Treat GPS tracking as pending verification and avoid inventing routes, timings, or other operational details.
- **Motion and accessibility**: Respect `prefers-reduced-motion`, use semantic HTML, and avoid touch-device hover traps.

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Modernize the existing transport page while closely following the supplied reference | The requested outcome is a focused visual refresh, not a separate website | — Pending |
| Reuse the Life of SAM footer and existing shared navbar unchanged | Preserves shared site chrome and avoids regressions to other routes | — Pending |
| Keep GPS availability explicitly conditional until verified | Existing transport content does not confirm GPS tracking | — Pending |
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
