import { useEffect, useRef, useState } from 'react';
import Sprig from './Sprig';
import SectionTitle from './SectionTitle';
import { Letter } from './Stationery';
import { copy } from '../copy';
import { deadlinePassed, formatDate, googleFormUrls, parseInstant } from '../lib/wedding';
import type { Language, WeddingConfig } from '../types';

export default function Rsvp({ language, config }: { language: Language; config: WeddingConfig }) {
  const t = copy[language];
  const [now, setNow] = useState(Date.now);
  const [opened, setOpened] = useState(false);
  const [loading, setLoading] = useState(true);
  const [slow, setSlow] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const heading = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = heading.current;
    if (!element || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      element.classList.remove('awaiting-view');
      observer.disconnect();
    });
    element.classList.add('awaiting-view');
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  const urls = googleFormUrls(config.rsvp.formUrl);
  const closed = deadlinePassed(config.rsvp.deadline, now);
  const invalidDeadline = Boolean(config.rsvp.deadline && !parseInstant(config.rsvp.deadline));
  const deadline = formatDate(config.rsvp.deadline, language, config.timeZone, { day: 'numeric', month: 'long', year: 'numeric', hour: 'numeric', minute: '2-digit' });

  useEffect(() => {
    const interval = window.setInterval(() => setNow(Date.now()), 1000);
    const onFocus = () => setNow(Date.now());
    window.addEventListener('focus', onFocus);
    return () => { window.clearInterval(interval); window.removeEventListener('focus', onFocus); };
  }, []);

  useEffect(() => {
    if (!opened || !loading || closed) return;
    const timeout = window.setTimeout(() => setSlow(true), 12000);
    return () => window.clearTimeout(timeout);
  }, [opened, loading, attempt, closed]);

  function reload() {
    setLoading(true);
    setSlow(false);
    setAttempt((value) => value + 1);
  }

  return (
    <section id="rsvp" className="rsvp-section section-pad" aria-labelledby="rsvp-title">
      <div className="section-shell rsvp-grid">
        <div className="rsvp-intro">
          <p className="eyebrow">{t.rsvpEyebrow}</p>
          <SectionTitle id="rsvp-title">{t.rsvpTitle}</SectionTitle>
          <p className="section-note">{t.rsvpNote}</p>
          <p className="deadline-note">{deadline ? <>{t.by}<br /><strong>{deadline}</strong></> : t.deadlinePending}</p>
          {urls && !invalidDeadline && !closed && <p className="small-note">{t.editPolicy}</p>}
        </div>
        <div className="reply-card">
          <Letter />
          {closed ? (
            <div className="form-state" role="status">
              <h3>{t.closedTitle}</h3><p>{t.closedBody}</p>
              <a className="button button-primary" href="#contact">{t.contactHost}</a>
            </div>
          ) : !urls || invalidDeadline ? (
            <div className="form-state" role={config.rsvp.formUrl || invalidDeadline ? 'alert' : 'status'}>
              {(config.rsvp.formUrl || invalidDeadline) && <span className="state-mark" aria-hidden="true">!</span>}
              <h3>{config.rsvp.formUrl || invalidDeadline ? t.formUnavailableTitle : t.pendingTitle}</h3>
              <p>{config.rsvp.formUrl || invalidDeadline ? t.formUnavailableBody : t.pendingBody}</p>
            </div>
          ) : (
            <div className="form-ready">
              <button type="button" className="button button-primary" onClick={() => { setOpened(!opened); setLoading(true); setSlow(false); }} aria-expanded={opened} aria-controls="google-rsvp">{opened ? t.closeForm : t.openForm}</button>
              <div id="google-rsvp" hidden={!opened}>{opened && (
                <div className="form-embed">
                  {loading && <p className="form-loading" role="status"><span className="loading-dot" aria-hidden="true" />{t.loadingForm}</p>}
                  {slow && loading && <p className="form-help-note" role="status">{t.slowForm}</p>}
                  <iframe key={attempt} src={urls.embed} title={t.formTitle} width="640" height="1000" referrerPolicy="strict-origin-when-cross-origin" onLoad={() => setLoading(false)} />
                  <details className="form-help"><summary>{t.formHelp}</summary><p>{t.formHelpBody}</p><button className="text-button" type="button" onClick={reload}>{t.reloadForm}</button></details>
                </div>
              )}</div>
              <a className="text-link external-form-link" href={urls.external} target="_blank" rel="noopener noreferrer">{t.externalForm}<span aria-hidden="true"> ↗</span></a>
              <p className="small-note">{t.googleNotice}</p>
            </div>
          )}
          <div ref={heading} className="reply-card-heading"><Sprig /><p>{t.rsvpFields}</p><Sprig /></div>
          <ul className="reply-fields">
            <li><span aria-hidden="true">01</span>{t.nameField}</li>
            <li><span aria-hidden="true">02</span>{t.attendanceField}</li>
            <li><span aria-hidden="true">03</span>{t.wishesField}</li>
          </ul>
          <p className="privacy-note">{t.wishesPrivate}</p>
        </div>
      </div>
    </section>
  );
}
