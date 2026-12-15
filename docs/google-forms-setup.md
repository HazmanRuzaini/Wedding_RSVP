# Google Forms setup

The website currently has no Google Form URL and collects no responses. Complete this setup in your own Google account before distributing invitations.

## Create one bilingual form

Use one published form with both languages in each label:

| Question | Type | Required |
| --- | --- | --- |
| Name / Nama | Short answer | Yes |
| Will you attend? / Adakah anda akan hadir? | Multiple choice: Yes, I will attend / Ya, saya akan hadir; No, I cannot attend / Tidak, saya tidak dapat hadir | Yes |
| Wishes for the newlyweds / Ucapan buat pengantin | Paragraph | No |

Ask each named invitee to submit separately. Do not add contact-number or email questions. Configure email collection off if you do not want it, and do not enable “Limit to 1 response” unless you accept Google's sign-in requirement. This setting does not provide one response per personal invitation code.

Keep the form's response-summary sharing disabled. Do not publish or publicly share the linked response spreadsheet. The website does not display replies or wishes; access in Google Forms and any linked Sheet remains your responsibility.

Google supports sharing forms through responder links and embedding published forms: [Publish and share a form](https://support.google.com/docs/answer/2839588).

## Add the responder URL

Copy the full published `https://docs.google.com/forms/d/e/.../viewform` URL into `rsvp.formUrl` in `src/config/wedding.ts`. The site derives the iframe URL by adding `embedded=true`. If Google gives you a shortened `forms.gle` link, open it and copy the full responder URL. Do not use the form editor URL.

The website loads the iframe after the guest presses “Open RSVP form”. An external responder link and reload/help controls remain available. The website cannot inspect the cross-origin form to establish whether a reply was submitted or whether Google showed a permission error. Google provides the actual confirmation screen.

## Editing and the RSVP deadline

Enable response editing if guests should be allowed to change their answers. Guests need to retain the edit-response link Google provides; the website has no response account or lookup service.

Set `rsvp.deadline` to an ISO timestamp with an explicit UTC offset and confirm the event's `timeZone`. At the cutoff, the website removes its form and directs guests to the host.

Configure the corresponding Google Forms controls at the cutoff, including stopping new responses and disabling further editing as needed. **Do not assume that hiding this website's iframe or stopping new responses automatically disables existing edit-response URLs.** This run has not tested that behavior against your form. Verify it with an earlier real test submission before treating the cutoff policy as enforced. Google's documented edit link can permit a holder to change a response, subject to the form's settings: [FormResponse edit-response URL](https://developers.google.com/apps-script/reference/forms/form-response#getEditResponseUrl()).

## Invitation validation

The `?invite=...` parameter changes the website greeting only. It does not authorize a Google Forms response. Prefilled fields are editable and must not be treated as proof of invitation. Check submitted names and duplicate replies against your own invitation list; apply the agreed cutoff when accepting corrections.

The confirmed approach accepts forwarded links and manual response review. It does not provide strict guest authorization.

## Database integration later

No database integration is included. The Google Forms REST responses resource documents read methods, not a create-response endpoint: [Forms REST reference](https://developers.google.com/workspace/forms/api/reference/rest).

For a future supported post-submission workflow, investigate an authorized Apps Script form-submit trigger or reading form/linked-Sheet responses and synchronizing them into your database. A trigger processes an already-recorded submission; it is not an invitation gate before submission. [Apps Script event objects](https://developers.google.com/apps-script/guides/triggers/events).

Before implementing synchronization, settle the database/API location, credentials, duplicate handling, edit handling, retry behavior, and how you will verify that each response reaches the database. Keep credentials outside the frontend configuration.

## Check before sharing

- Submit from a signed-out phone and laptop.
- Test both attendance choices and an optional wish.
- Confirm replies and wishes are not publicly visible.
- Test the edit link before and after cutoff.
- Confirm one reply per person is understood and duplicate handling is defined.
- Check host contacts, map links, and both site languages with real content.
