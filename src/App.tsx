import { useEffect, useRef, useState } from 'react';
import { wedding } from './config/wedding';
import { copy } from './copy';
import { emailHref, formatDate, initialLanguage, invitationId, phoneHref, safeExternalUrl } from './lib/wedding';
import Rsvp from './components/Rsvp';
import SectionTitle from './components/SectionTitle';
import Sprig from './components/Sprig';
import { Journey, Rings } from './components/Stationery';
import type { Language } from './types';

function savedLanguage() {
  try { return localStorage.getItem('wedding-language'); } catch { return null; }
}

export default function App() {
  const [language, setLanguage] = useState<Language>(() => initialLanguage(location.search, savedLanguage()));
  const [inviteId, setInviteId] = useState(() => invitationId(location.search));
  const [menuOpen, setMenuOpen] = useState(false);
  const [showCurtain, setShowCurtain] = useState(() =>
    !location.hash && !window.scrollY && window.matchMedia?.('(prefers-reduced-motion: no-preference)').matches
  );
  const menuButton = useRef<HTMLButtonElement>(null);
  const t = copy[language];
  const invitation = inviteId && Object.hasOwn(wedding.invitations, inviteId) ? wedding.invitations[inviteId] : null;
  const unknownInvite = Boolean(inviteId && !invitation);
  const names = wedding.partners.map((name, index) => name?.[language] || (index === 0 ? t.partnerOne : t.partnerTwo));
  const date = formatDate(wedding.startsAt, language, wedding.timeZone, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const time = formatDate(wedding.startsAt, language, wedding.timeZone, { hour: 'numeric', minute: '2-digit', timeZoneName: 'short' });
  const mapsUrl = safeExternalUrl(wedding.venue.mapsUrl);
  const nav = [{ id: 'the-day', label: t.day }, { id: 'schedule', label: t.schedule }, { id: 'directions', label: t.directions }, { id: 'rsvp', label: t.rsvp }];

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = wedding.partners.every(Boolean) ? `${names.join(' & ')} | ${t.brand}` : `${t.brand} | ${language === 'ms' ? 'Jemputan' : 'Invitation'}`;
    const url = new URL(location.href);
    url.searchParams.set('lang', language);
    history.replaceState(null, '', url);
    try { localStorage.setItem('wedding-language', language); } catch { /* The language switch still works when storage is unavailable. */ }
  }, [language, names[0], names[1], t.brand]);

  useEffect(() => {
    if (!menuOpen) return;
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') { setMenuOpen(false); menuButton.current?.focus(); }
    }
    document.addEventListener('keydown', escape);
    return () => document.removeEventListener('keydown', escape);
  }, [menuOpen]);

  function clearInvitation() {
    const url = new URL(location.href);
    url.searchParams.delete('invite');
    history.replaceState(null, '', url);
    setInviteId(null);
  }

  return (
    <>
      <a className="skip-link" href="#invitation">{t.skip}</a>
      <header className="site-header">
        <div className="header-inner">
          <a className="wordmark" href="#invitation" onClick={() => setMenuOpen(false)}>{t.brand}<span className="wordmark-dot" aria-hidden="true">.</span></a>
          <nav className="desktop-nav" aria-label={t.navLabel}>{nav.map((item) => <a key={item.id} href={`#${item.id}`}>{item.label}</a>)}</nav>
          <div className="header-actions">
            <div className="language-switch" role="group" aria-label={t.languageLabel}>
              <button type="button" lang="en" aria-label="English" aria-pressed={language === 'en'} onClick={() => setLanguage('en')}>EN</button>
              <span aria-hidden="true">/</span>
              <button type="button" lang="ms" aria-label="Bahasa Melayu" aria-pressed={language === 'ms'} onClick={() => setLanguage('ms')}>BM</button>
            </div>
            <button type="button" className="menu-button" ref={menuButton} aria-expanded={menuOpen} aria-controls="mobile-nav" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? t.close : t.menu}<span aria-hidden="true">{menuOpen ? '−' : '+'}</span></button>
          </div>
        </div>
        <nav id="mobile-nav" className={`mobile-nav ${menuOpen ? 'is-open' : ''}`} aria-label={t.navLabel} hidden={!menuOpen}>{nav.map((item) => <a key={item.id} href={`#${item.id}`} onClick={() => setMenuOpen(false)}>{item.label}</a>)}</nav>
      </header>

      <main>
        {unknownInvite && <aside className="invitation-notice" role="status"><div><strong>{t.unknownTitle}</strong><p>{t.unknownBody}</p></div><button type="button" className="text-button" onClick={clearInvitation}>{t.generalInvitation}</button></aside>}
        <section id="invitation" className="hero" aria-labelledby="couple-names">
          <div className="hero-side-note" aria-hidden="true">{t.invitation}</div>
          <div className="invitation-paper">
            {showCurtain && (
              <div className="curtain" aria-hidden="true" onAnimationEnd={() => setShowCurtain(false)}>
                <span /><span />
              </div>
            )}
            <div className="paper-top"><span className="stationery-rule" aria-hidden="true" /><p className="eyebrow">{t.invitation}</p><span className="stationery-rule" aria-hidden="true" /></div>
            <p className="hero-intro">{invitation ? invitation.greeting[language] : t.together}</p>
            {invitation && invitation.members.length > 0 && <div className="invited-members"><span className="sr-only">{t.invitedNames}: </span>{invitation.members.join(' · ')}</div>}
            <h1 id="couple-names" className="couple-names">
              <span>{names[0]}</span>
              <span className="ampersand" aria-hidden="true"><Sprig />&<Sprig /></span>
              <span className="sr-only"> & </span>
              <span>{names[1]}</span>
            </h1>
            {wedding.partners.some((name) => !name) && <p className="placeholder-label">{t.namesPending}</p>}
            <p className="hero-message">{t.invitationNote}</p>
            <div className="hero-event"><p>{date || t.datePending}</p><span className="small-divider" aria-hidden="true" /><p>{wedding.venue.name?.[language] || t.venuePending}</p></div>
            <a className="button button-primary" href="#rsvp">{t.kindlyRsvp}</a>
          </div>
          <a className="explore-link" href="#the-day">{t.discover}<span className="down-line" aria-hidden="true" /></a>
        </section>

        <section id="the-day" className="occasion section-pad" aria-labelledby="day-title">
          <div className="section-shell occasion-grid">
            <div className="occasion-story">
              <div className="occasion-intro">
                <Rings />
                <p className="eyebrow">{t.dayEyebrow}</p>
                <SectionTitle id="day-title">{t.dayTitle}</SectionTitle>
                <p className="section-note">{t.dayNote}</p>
              </div>
            </div>
            <dl className="event-details">
              <div><dt>{t.when}</dt><dd><span>{date || t.datePending}</span><span className="detail-secondary">{time || t.timePending}</span></dd></div>
              <div><dt>{t.where}</dt><dd><span>{wedding.venue.name?.[language] || t.venuePending}</span>{wedding.venue.address && <span className="detail-secondary">{wedding.venue.address[language]}</span>}</dd></div>
              {wedding.dressCode && <div><dt>{t.dressCode}</dt><dd>{wedding.dressCode[language]}</dd></div>}
            </dl>
          </div>
        </section>

        <section id="schedule" className="schedule-section section-pad" aria-labelledby="schedule-title">
          <div className="section-shell schedule-grid">
            <div>
              <p className="eyebrow">{t.scheduleEyebrow}</p>
              <SectionTitle id="schedule-title">{t.scheduleTitle}</SectionTitle>
              <p className="section-note">{wedding.schedule.length ? t.scheduleNote : t.schedulePending}</p>
            </div>
            {wedding.schedule.length > 0 && (
              <ol className="timeline">
                {wedding.schedule.map((item) => (
                  <li key={item.id}>
                    <span className="timeline-time">{item.time?.[language] || t.timePending}</span>
                    <h3>{item.title[language]}</h3>
                  </li>
                ))}
              </ol>
            )}
          </div>
        </section>

        <section id="directions" className="directions-section section-pad" aria-labelledby="directions-title">
          <div className="section-shell directions-grid">
            <div className="directions-intro"><p className="eyebrow">{t.directionsEyebrow}</p><SectionTitle id="directions-title">{t.directionsTitle}</SectionTitle><Journey /></div>
            <div className="venue-sheet"><p className="eyebrow">{t.where}</p><h3>{wedding.venue.name?.[language] || t.venuePending}</h3><p>{wedding.venue.address?.[language] || t.venueAddressPending}</p>{mapsUrl ? <a className="button button-outline" href={mapsUrl} target="_blank" rel="noopener noreferrer">{t.openMap}<span className="sr-only"> ({t.mapsNewTab})</span><span aria-hidden="true">↗</span></a> : <p className="venue-pending-note">{t.mapPending}</p>}</div>
          </div>
        </section>

        <Rsvp language={language} config={wedding} />

        <section id="contact" className="contact-section section-pad" aria-labelledby="contact-title">
          <div className="section-shell contact-grid"><div><p className="eyebrow">{t.contactEyebrow}</p><SectionTitle id="contact-title">{t.contactTitle}</SectionTitle></div><div className="contact-details"><p className="section-note">{t.contactNote}</p>{wedding.hosts.length > 0 ? <ul className="host-list">{wedding.hosts.map((host) => { const email = emailHref(host.email); const phone = phoneHref(host.phone); return <li key={host.name}><h3>{host.name}</h3><div>{email && <a className="text-link" href={email}>{t.email} <span className="sr-only">{host.name}</span></a>}{phone && <a className="text-link" href={phone}>{t.call} <span className="sr-only">{host.name}</span></a>}{!email && !phone && <p className="small-note">{t.contactPending}</p>}</div></li>; })}</ul> : <p className="contact-pending">{t.contactPending}</p>}</div></div>
        </section>
      </main>

      <footer className="site-footer"><p className="eyebrow">{t.withLove}</p><p className="footer-names">{names[0]} <span>&</span> {names[1]}</p><p>{t.footerNote}</p><a className="text-link" href="#invitation">{t.backTop}<span aria-hidden="true"> ↑</span></a></footer>
    </>
  );
}
