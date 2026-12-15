# Wedding RSVP implementation plan

Scope confirmed by the user in the interview on 30 November 2026. The first delivery is a local project, without publication or database synchronization.

## Agreed product

- One couple, one wedding event.
- Responsive invitation for phones and laptops, in English and Bahasa Melayu.
- Nude/champagne-gold/white stationery direction with elegant serif headings, warm dark text, and restrained decoration.
- Invitation opening, date/time/venue, brief event schedule, directions, RSVP, host contact, and dress code when applicable.
- Clearly labelled placeholder names and event details. No real photos until the user supplies them.
- Personal invitation links provide a greeting. Forwarded links remain usable; these links are convenience features, not access control.
- Hosts validate submitted names against the invitation list, including duplicates and uninvited names. The website does not enforce named guest limits or provide authentication.
- One Google Forms submission per invited person: required name, required attendance yes/no, optional wishes. No guest phone, email, meal, or accessibility fields.
- English/Bahasa Melayu website switch; a single Google Form with both languages in its questions.
- Wishes private to the couple, with no public guestbook.
- Intended response-edit policy: changes until the RSVP deadline; contact the host afterwards. Configure and verify the corresponding Google Forms controls before launch.

## Implementation

React and TypeScript with Vite, native CSS, self-hosted Fontsource fonts, and a single public event configuration file. No API, database, account, admin dashboard, or messaging service is required for the local first version.

| Work | Status |
| --- | --- |
| Record confirmed scope and visual direction | Implemented |
| Scaffold React/TypeScript/Vite project | Implemented |
| Build bilingual content sections and responsive CSS | Implemented; visual browser verification outstanding |
| Personal invitation greetings and unknown-link state | Implemented |
| Honest form-pending and unavailable states | Implemented |
| Lazy Google Form iframe, loading help, reload, external fallback | Implemented; real Google Form not supplied or tested |
| Deadline UI and contact routing | Implemented; Google Forms enforcement is separate |
| Automated logic and DOM interaction checks | See current verification report |
| Real event content, Google Form setup, and live submission testing | Pending user-supplied content and form |
| Database synchronization | Deferred |
| Hosting/publication | Deferred |

## Acceptance for the local version

The project builds, the configured language controls all site copy, navigation anchors resolve, unknown invitation IDs have a recovery path, placeholder content is explicit, and the site does not imply a successful submission or database write. A form URL is validated before embedding. Invalid form configuration or an invalid configured cutoff produces an unavailable state.

The website removes its embedded form after the configured cutoff. This depends on the guest device clock and only affects this website. Direct Google Form access and previously issued edit-response URLs are governed by Google Forms; the host must configure and verify those separately. There is no claim of server-enforced privacy, authorization, or deadlines.

## Live launch prerequisites

1. Supply real names, event timestamp/timezone, venue/address/directions, schedule, host contact, RSVP deadline, and optional dress code.
2. Create and publish the bilingual form, disable public response summaries, and confirm access without unexpected Google sign-in.
3. Configure response editing and cutoff policy in Google Forms. Verify both new submissions and previously issued edit links after cutoff.
4. Replace the placeholder form configuration and test actual submissions, declines, edits, private wishes, and host review.
5. Complete browser/device visual checks, including English and Malay, keyboard navigation, zoom, and narrow widths.
6. Choose hosting and publish only when ready. Database integration is a later task with its own persistence verification.
