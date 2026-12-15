# Verification record

## Invitation motion update

Chrome viewport checks covered 320 × 568, 390 × 844, 768 × 1024, 1024 × 768 and 1440 × 900. The checks sampled English and Bahasa Melayu with normal and reduced motion. They covered the curtain opening, reversible heading transitions, horizontal overflow, the event and RSVP links and skipping the curtain on a direct section link. Captures and measurements are in `output/playwright/invitation/`. Safari, physical devices and live Google Forms submissions remain unverified.

The records below describe the original implementation before the motion update and removal of the design preview banner.

## Checks completed

| Check | Result and evidence |
| --- | --- |
| Production build | PASS: `npm run build` completed TypeScript checking and Vite 8.4.0 production bundling. |
| Logic tests | PASS: 10 tests in `src/lib/wedding.test.ts`. Covers language selection, invitation parameters, allowed form URLs, malicious/malformed links, impossible dates, timezone-specific cutoff, and date formatting. |
| DOM interaction tests | PASS: 12 tests in `src/App.ui.test.tsx`, using Vitest and jsdom. Covers bilingual content/title/document language, preference persistence and storage failure, unknown invitations, menu Escape/focus recovery, anchor destinations, configured directions/contacts, lazy form opening/closing, retained opener focus, loading/reload/help, and cutoff removal of an open iframe. |
| Local HTTP response | PASS: development server returned HTTP 200 at `http://127.0.0.1:5173/`. This confirms serving, not visual rendering. |
| Contrast | PASS: WCAG relative-luminance calculation over all 12 combinations of three text colours and four light surfaces. Minimum normal-text ratio 4.67:1; minimum accent/focus ratio 4.80:1. |
| Independent source review | Completed. Corrected form-opener focus loss by preserving the button and giving it open/close states. Moved the directions introduction before venue content in DOM order. |
| Dependency reproducibility | Exact versions saved in `package.json` and synchronized `package-lock.json`. |

### Contrast evidence

| Text | Warm white | Ivory | Nude banner | RSVP surface |
| --- | ---: | ---: | ---: | ---: |
| Main `#43362e` | 11.45 | 10.61 | 8.71 | 9.27 |
| Supporting `#705d50` | 6.14 | 5.69 | 4.67 | 4.97 |
| Accent `#765a30` | 6.31 | 5.85 | 4.80 | 5.11 |

Decorative light rules are not controls. Main button text reverses the warm-white/main-text pair; the hover background is also dark. These measurements do not establish full WCAG conformance.

## Antislop gate record

`PASS (source)` means the cited source was inspected; it does not claim browser rendering. `NOT VERIFIED` identifies a remaining acceptance check.

| Rule | Status and evidence |
| --- | --- |
| R-01 gradients/glows | PASS (source): none used in `src/styles.css`. |
| R-02 copy punctuation | PASS (source): no em dashes in site source copy. |
| R-03 responsive overflow | NOT VERIFIED: mobile-first CSS and 600/900/1200px reflow rules exist; actual overflow and clipping need browser measurements. |
| R-04 icons | PASS (source): no decorative icon library; external-link arrows indicate opening another destination. |
| R-05 composition | PASS (source): invitation, definition list, programme, venue sheet, RSVP panel, and contact sections have distinct structures. Visual rhythm remains to be inspected. |
| R-06 typography | PASS (source): serif/sans purpose documented in `DESIGN.md`; no large monospace or tracked uppercase labels. |
| R-07 background pattern | PASS (source): no grid or graph-paper backdrop. |
| R-08 decorative arrows | PASS (source): arrows limited to external destinations and back-to-top action. |
| R-09 badges | PASS (source): no promotional badges. Placeholder banner communicates the approved preview state. |
| R-10 glass effects | PASS (source): no glassmorphism. |
| R-11 shapes | PASS (source): invitation arch, square panels, and small-radius action buttons have distinct purposes. |
| R-12 shadows | PASS (source): no component shadows. |
| R-13 glows | PASS (source): none. |
| R-14 feature cards | PASS (source): no generic feature-card grid. |
| R-15 action copy | PASS (source): invitation, RSVP, directions, language, menu, and contact controls name their actions. |
| R-16 prose | PASS (source): bilingual invitation copy without generic marketing claims. |
| R-17 statistics | PASS (source): no invented statistics or countdown date. RSVP field numbering is a list sequence, not a claimed metric. |
| R-18 testimonials | PASS (source): none. |
| R-19 motion | PASS (source): only short state transitions and anchor scrolling; no animation loop. |
| R-20 identity | PASS (source): approved stationery/typography direction in `DESIGN.md`; overall appearance not visually verified. |
| R-21 theme | PASS (source): fixed light stationery theme follows the approved direction. |
| R-22 illustrations | PASS (source): none. |
| R-23 assets | PASS (source): no invented photography, personal logo, guest list, event facts, or testimonials. User approved the included section structure. |
| R-24 navigation | PASS: DOM test confirms every internal anchor has a destination. |
| R-25 text contrast | PASS: all 12 measured text/background combinations exceed 4.5:1. |
| R-26 functional controls | PASS (DOM): language, menu, recovery, RSVP opener/closer, reload/help, anchors, and configured links tested. Actual external destinations/submission need real content. |
| R-27 data states | PASS (DOM): empty programme/contact, pending form, invalid configuration, loading, delayed loading, and closed RSVP states present. |
| R-28 FAQ | PASS (source): no filler FAQ. |
| R-29 palette | PASS (source): white/ivory/nude neutrals with warm dark text and one gold accent family. |
| R-30 imitation | PASS (source): no reference site or copied brand interface. |
| R-31 rationale | PASS (source): visual choices documented in `DESIGN.md`; no decorative code-comment banners. |
| R-32 keyboard/focus | PARTIAL: menu Escape/focus, skip link, and form opener focus tested in DOM. Real keyboard flow and visible focus need browser verification. |
| R-33 source edits | PASS: features implemented directly in React/CSS source. |
| R-34 themes | PASS (source): no theme toggle or unimplemented secondary theme. |
| R-35 execution and click-through | PARTIAL: build, HTTP serving, and automated DOM interaction tests pass. Browser click-through unavailable. |
| R-36 claims | PASS (source): no fabricated security, persistence, compliance, customer, or measured-performance claims. |
| R-37 direction | PASS: palette, typography, placeholders, and scope confirmed before implementation. Dials recorded in `DESIGN.md`. |
| R-38 factual content | PASS (source): missing names, dates, venue, programme, and contacts are explicit pending content. No fake submission success. |
| R-39 accessible controls | PARTIAL: native controls, accessible labels, document language/title/landmarks, reduced-motion rules, and focus styling present. Actual zoom, pointer sizes, and assistive-technology experience need browser/device checks. |
| R-40 media/performance | PASS (source): no raster/video media or third-party head scripts; fonts bundled locally. No unmeasured performance claim. |

Liveliness and craftsmanship remain **visually unverified**. The source implements the stated dials, a names focal point, structural whitespace, stationery motif, and restrained accent. A reviewer must still inspect those properties in the rendered site rather than infer a complete visual pass from source.

## Browser limitation

Attempting to open the in-app browser returned “The browser access host is unavailable.” The available native Brave window then required computer-control approval, which timed out. No alternate browser-control path was used. jsdom executes application interactions but does not lay out or paint the page.

## Before launch

- Inspect English and Malay at narrow phone, tablet, and laptop widths, including long real names.
- Check horizontal overflow, 200% zoom, visible focus, menu behaviour, and anchor positions under the sticky header.
- Supply and test the real Google Form, signed out, including submit, decline, optional wishes, edit links, and post-deadline behaviour.
- Verify privacy settings, host contact links, map URL, and manual invitation/duplicate review.
- Add and independently verify database synchronization only in the later integration phase.
