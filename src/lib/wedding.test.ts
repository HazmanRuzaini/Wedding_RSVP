import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { deadlinePassed, emailHref, formatDate, googleFormUrls, initialLanguage, invitationId, parseInstant, phoneHref, safeExternalUrl } from './wedding.ts';

describe('guest language and invitation links', () => {
  it('honours a supported link language before the saved preference', () => {
    assert.equal(initialLanguage('?lang=en&invite=family', 'ms'), 'en');
    assert.equal(initialLanguage('?lang=ms', 'en'), 'ms');
    assert.equal(initialLanguage('?lang=unknown', 'ms'), 'ms');
    assert.equal(initialLanguage('', null), 'en');
  });

  it('reads invitation IDs without interpreting them as markup', () => {
    assert.equal(invitationId('?invite=family%20one&lang=ms'), 'family one');
    assert.equal(invitationId('?invite='), null);
    assert.equal(invitationId('?invite=%3Cscript%3E'), '<script>');
  });
});

describe('Google Forms embedding', () => {
  it('adds embed mode while retaining prefilled fields', () => {
    const result = googleFormUrls('https://docs.google.com/forms/d/e/example-form/viewform?entry.123=Guest%20One#top');
    assert.ok(result);
    assert.equal(new URL(result.embed).searchParams.get('embedded'), 'true');
    assert.equal(new URL(result.embed).searchParams.get('entry.123'), 'Guest One');
    assert.equal(new URL(result.external).searchParams.has('embedded'), false);
    assert.equal(new URL(result.external).hash, '');
  });

  it('accepts the documented viewform route variants', () => {
    assert.ok(googleFormUrls('https://docs.google.com/forms/d/example/viewform'));
    assert.ok(googleFormUrls('https://docs.google.com/forms/u/0/d/e/example/viewform'));
  });

  it('rejects missing, shortened, editable and spoofed form URLs', () => {
    for (const value of [null, '', 'javascript:alert(1)', 'https://forms.gle/example', 'https://docs.google.com/forms/d/example/edit', 'http://docs.google.com/forms/d/e/example/viewform', 'https://docs.google.com.evil.test/forms/d/e/example/viewform', 'https://user:secret@docs.google.com/forms/d/example/viewform', 'https://docs.google.com:444/forms/d/e/example/viewform']) {
      assert.equal(googleFormUrls(value), null, String(value));
    }
  });
});

describe('RSVP deadlines', () => {
  it('closes at the exact configured instant regardless of the guest timezone', () => {
    const deadline = '2027-06-01T23:59:00+08:00';
    const cutoff = Date.parse('2027-06-01T15:59:00Z');
    assert.equal(deadlinePassed(deadline, cutoff - 1), false);
    assert.equal(deadlinePassed(deadline, cutoff), true);
    assert.equal(deadlinePassed(deadline, cutoff + 1), true);
  });

  it('rejects impossible dates and dates without a timezone', () => {
    for (const value of [null, 'not-a-date', '2027-06-01T23:59', '2027-02-29T12:00:00+08:00', '2027-04-31T12:00:00Z', '2027-06-01T24:00:00Z']) assert.equal(parseInstant(value), null);
    assert.ok(parseInstant('2028-02-29T12:00:00+08:00'));
  });

  it('does not manufacture a deadline or event date from placeholders', () => {
    assert.equal(deadlinePassed(null, Date.now()), false);
    assert.equal(formatDate(null, 'en', 'Asia/Kuala_Lumpur', { day: 'numeric' }), null);
    assert.equal(formatDate('2027-06-01T00:00:00Z', 'en', 'Invalid/Timezone', {}), null);
  });

  it('formats event dates in the configured event timezone', () => {
    assert.equal(formatDate('2027-06-01T20:00:00Z', 'en', 'Asia/Kuala_Lumpur', { day: 'numeric' }), '2');
  });
});

describe('configured links', () => {
  it('keeps executable and malformed URLs out of directions and contact links', () => {
    assert.equal(safeExternalUrl('javascript:alert(1)'), null);
    assert.equal(safeExternalUrl('https://user:password@example.com'), null);
    assert.equal(safeExternalUrl('https://maps.google.com/?q=venue'), 'https://maps.google.com/?q=venue');
    assert.equal(phoneHref('+60 (12) 345-6789'), 'tel:+60123456789');
    assert.equal(phoneHref('javascript:alert(1)'), null);
    assert.equal(emailHref('host@example.com'), 'mailto:host@example.com');
    assert.equal(emailHref('host@example.com?bcc=other@example.com'), null);
  });
});
