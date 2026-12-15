# Wedding RSVP

A local React/TypeScript wedding invitation in English and Bahasa Melayu. Built from the confirmed interview scope, with a Google Forms RSVP integration point. The current design uses clearly labelled placeholders and does not collect or save responses.

## Run locally

Requires a current Node.js version supported by Vite. The development machine was verified with Node 26.

```sh
npm ci
npm run dev
```

Open the Local URL printed by Vite. Other commands:

```sh
npm test
npm run build
npm run preview
```

## Deploy to GitHub Pages

In the repository, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**. Push the deployment workflow to `main`. It builds and publishes `dist/` on each push to `main`. You can also run it from the **Actions** tab.

Open the site URL shown by the successful **Deploy wedding RSVP to GitHub Pages** run. The Vite build uses relative asset URLs so the invitation works under the repository path.

## Event configuration

Edit [`src/config/wedding.ts`](src/config/wedding.ts). Page copy lives in [`src/copy.ts`](src/copy.ts); styles live in [`src/styles.css`](src/styles.css).

| Setting | Purpose |
| --- | --- |
| `partners` | Two objects containing `en` and `ms` names. Use the same name in both languages where appropriate. |
| `startsAt` | ISO timestamp with an explicit offset, for example `YYYY-MM-DDTHH:mm:ss+08:00`. Leave `null` until confirmed. |
| `timeZone` | Event timezone, initially `Asia/Kuala_Lumpur`; confirm it for the real venue. |
| `venue` | Bilingual venue name/address and an HTTPS directions URL. |
| `schedule` | Programme entries with a stable `id`, bilingual `title`, and bilingual display `time`. Empty initially. |
| `dressCode` | Optional bilingual text. The section is omitted when `null`. |
| `hosts` | Host display names with an email and/or phone contact. No guest phone field is collected. |
| `rsvp.formUrl` | Published `https://docs.google.com/forms/d/e/.../viewform` responder URL. Short `forms.gle` and editor URLs are rejected. |
| `rsvp.deadline` | ISO timestamp with an explicit offset. At this instant the website replaces the form with a host-contact message. |
| `invitations` | Public greeting configuration for personal links. These are not passwords or access rules. |

An unset form URL shows an honest pending state. An invalid form URL or malformed deadline shows an unavailable state. When configured, the embedded Google Form is loaded only after a guest chooses to open it; an external link and reload/help controls are also provided. A browser cannot reliably inspect a cross-origin Google Form's submission result, so the website never manufactures a success message.

## Personal links and languages

```text
http://localhost:5173/?invite=preview&lang=en
http://localhost:5173/?invite=preview&lang=ms
```

Add an invitation key to `invitations` and use it as the `invite` parameter. The optional `members` array can show the invited names. Unknown keys display a helpful notice and permit returning to the general invitation. All greeting configuration is public in the built JavaScript. Do not store private guest records, credentials, or security tokens here.

Language choices update the document language, headings, labels, title, URL, and local preference. The embedded form has its own bilingual questions; changing the website language cannot translate Google's iframe.

## Before real invitations go out

1. Replace the names, event date/time, venue, schedule, and host contacts; confirm the event timezone.
2. Create and publish the real bilingual Google Form with required **name**, required **attendance yes/no**, and optional **wishes**. Keep wishes/responses private and disable public response summaries.
3. Configure response editing and the RSVP cutoff in Google Forms. The website's cutoff only controls this page: direct form URLs and existing edit links are governed by Google. Do not treat this UI as server-enforced deadline protection.
4. Add the responder URL, RSVP deadline, and personal greetings. Test the form on a signed-out phone and laptop, including submit, edit, decline, and closed states.
5. Validate names and duplicates against the invitation list. Forwarded links and prefilled names are not authorization.
6. Connect the database later through a supported integration and verify end-to-end persistence before claiming it exists. No database or synchronization code is included here.
7. Deploy the static `dist/` output and verify the published invitation. GitHub Pages serves the site publicly. The `noindex, nofollow` tag discourages search engine indexing.

See [`docs/plan.md`](docs/plan.md), [`DESIGN.md`](DESIGN.md), and [`docs/google-forms-setup.md`](docs/google-forms-setup.md) for scope, design decisions, and Google Forms configuration.
