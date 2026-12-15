# Wedding invitation design

The invitation uses quiet, stationery-inspired styling for friends and family. ENERGY 1 / RHYTHM 2 / MOTION 3.

The user approved nude tones, champagne gold, and white contrast; elegant serif headings, warm dark text, generous white space, and a typography-led first version. Real photography will be added only when supplied. English and Bahasa Melayu have equal access through a visible language switch.

## Foundations

| Role | Choice | Purpose |
| --- | --- | --- |
| Background | Warm white `#fffdfa`, ivory `#f8f4ee` | A paper invitation rather than an application dashboard. |
| RSVP surface | Nude `#eee4d9` | Marks the transition from event information to the guest's reply. |
| Main text | Warm brown `#43362e` | Clear reading without harsh black. |
| Display text and primary actions | Navy `#243e5a` | Links the names and headings to the RSVP action. |
| Button hover and schedule | Dusty blue `#466586`, pale blue `#edf2f6` | Echoes the flowers while keeping the rest of the paper warm. |
| Secondary text | `#705d50` | Readable supporting information. |
| Champagne accent | `#765a30` | A darker gold for readable labels, rules, and focus indicators. |
| Decorative rules | `#d4c3ae` | Stationery framing; not relied on to identify interactive controls. |
| Headings | Cormorant Garamond | Formal invitation character and a distinct typographic focal point. |
| Body | DM Sans | Legible bilingual instructions and navigation. |

Fonts are installed locally through Fontsource. The build includes both fonts and the two transparent WebP watercolours in `src/assets`.

## Composition and interaction

- A fine double-rule invitation frame and a large italic ampersand provide the repeated identity motif. They do not represent a fabricated personal logo.
- Dusty blue roses and ivory peonies frame the lower corners of the invitation, in front of the curtains. A lighter anemone and forget-me-not divider marks the programme and closing note. Both are decorative and leave the text and controls unobstructed.
- The couple's names anchor the opening. They stay explicitly identified as placeholders until configured.
- Event details use a definition list; the programme has a timeline only when real entries exist. Empty programme and location states are honest content, not fictional times or a fake map.
- Layouts reflow across narrow phones, medium widths, and laptops. A labelled mobile menu and prominent RSVP anchor keep the primary task reachable.
- The RSVP panel places the active form button or current availability above the field summary. Editing instructions appear only for an available form.
- The invitation recedes as guests scroll. The rings draw in above the centred wedding message. Its two lines come into focus in sequence, with the second in champagne italic. On taller screens the message briefly holds its position while the event details approach. Short screens keep the text in the normal flow.
- Native scrolling also controls the header progress rule, the later headings, the route line and the rising letter. Reversing the scroll reverses the transitions. Browsers without scroll timelines show the settled layout.
- Directions and host contact links appear only when valid destinations are configured.
- Champagne curtains part inside the arch over 3.2 seconds on a fresh visit to the top of the invitation. The opening skips direct section links and never intercepts taps or scrolling. Gold sprigs begin drawing outward from the ampersand 1.1 seconds into the opening. A smaller pair marks the reply heading when it first comes into view. Reduced-motion preferences show the finished artwork and disable pinning, smooth scrolling and transitions.
- Warm white is the fixed theme because the approved design references wedding stationery. A theme toggle is outside the agreed scope.

## Verification limits

Chrome viewport checks covered English and Malay examples from 320 to 1440 CSS pixels, RSVP navigation and reduced motion. Physical devices, Safari and live form submission remain unverified.
