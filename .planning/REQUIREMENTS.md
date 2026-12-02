# Requirements: Sri Aurobindo Mira Universal School Transport Page

**Defined:** 2026-12-02
**Core Value:** Help families understand the school's transport services and safety practices through a clear, trustworthy, and polished page.

## v1 Requirements

### Hero and Services

- [ ] **HERO-01**: The `/transport` page presents the school identity, existing site navigation, the heading “Safe Journeys. Brighter Futures.”, the supplied supporting copy, a school bus photograph, and an “Explore Transport” action.
- [ ] **SERV-01**: The page presents the four requested transport-service cards with readable labels, accessible icons, and responsive card layouts.
- [ ] **SERV-02**: GPS availability is presented as pending school verification, not as a confirmed service.

### Safety and Routes

- [ ] **SAFE-01**: The page presents “Safety Comes First”, the supplied description, a suitable transport-assistance photograph, and the three requested safety points.
- [ ] **ROUT-01**: The page presents “A Smooth Ride Every Day”, its supplied description, and a route illustration with a bus, location markers, and a school; it does not invent actual stop names or schedules.

### Guidelines and Parent Trust

- [ ] **GUID-01**: The page presents the three requested transport-guideline cards with their supplied descriptions.
- [ ] **PARN-01**: The page presents “What Parents Value” and the testimonial text supplied by the user, without inventing a parent name or attribution.
- [ ] **CTA-01**: The closing call to action uses the supplied heading and links “Contact the School” to the existing `/contact-us` route.

### Site Integration and Quality

- [ ] **SITE-01**: The route uses the existing shared navbar and the exact Life of SAM footer already rendered by the root layout; shared chrome is not duplicated or modified.
- [ ] **RESP-01**: The page adapts to desktop, tablet, and mobile layouts, keeps hero text before its image on mobile, supports the requested card grids, and avoids horizontal overflow.
- [ ] **A11Y-01**: The page uses semantic structure, meaningful image alternatives, keyboard-visible focus, reduced-motion support, and touch-friendly interactions.
- [ ] **MOTN-01**: Page-specific transitions include subtle scroll reveals, image/card hover feedback, and smooth anchor navigation without excessive motion or touch-only hover behavior.
- [ ] **SEO-01**: The route retains descriptive page metadata and uses optimized local images, loading below-the-fold imagery lazily where supported.
- [ ] **SCOPE-01**: Application-code changes remain limited to `/transport` and its necessary page-specific components, styles, or assets; no other route, shared component, global style, token, API, or dependency is changed.

## v2 Requirements

(None identified — all requested page behavior is in the current scope.)

## Out of Scope

| Feature | Reason |
|---------|--------|
| Changes to other routes or shared site chrome | The requested change must remain confined to `/transport`; the existing shared navbar and footer must stay untouched. |
| Actual route lists, pickup times, or stop locations | These operational facts were not provided and must not be fabricated. |
| A confirmed GPS-tracking claim | Existing content does not verify GPS availability; display it as conditional pending confirmation. |
| New backend features, APIs, or dependencies | The page can use existing routing, components, styles, and assets. |

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| HERO-01 | Pending roadmap | Pending |
| SERV-01 | Pending roadmap | Pending |
| SERV-02 | Pending roadmap | Pending |
| SAFE-01 | Pending roadmap | Pending |
| ROUT-01 | Pending roadmap | Pending |
| GUID-01 | Pending roadmap | Pending |
| PARN-01 | Pending roadmap | Pending |
| CTA-01 | Pending roadmap | Pending |
| SITE-01 | Pending roadmap | Pending |
| RESP-01 | Pending roadmap | Pending |
| A11Y-01 | Pending roadmap | Pending |
| MOTN-01 | Pending roadmap | Pending |
| SEO-01 | Pending roadmap | Pending |
| SCOPE-01 | Pending roadmap | Pending |

**Coverage:**
- v1 requirements: 14 total
- Mapped to phases: 0
- Unmapped: 14

---
*Requirements defined: 2026-12-02*
*Last updated: 2026-12-02 after initial definition*
