import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import Rsvp from './components/Rsvp';
import { wedding } from './config/wedding';

vi.mock('./config/wedding', async (original) => {
  const module = await original<typeof import('./config/wedding')>();
  return { wedding: structuredClone(module.wedding) };
});

const originalConfig = structuredClone(wedding);

beforeEach(() => {
  Object.assign(wedding, structuredClone(originalConfig));
  localStorage.clear();
  history.replaceState(null, '', '/');
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe('invitation experience', () => {
  it('labels placeholders and never pretends to collect a reply without a configured form', () => {
    render(<App />);
    expect(screen.queryByText('Design preview')).toBeNull();
    expect(screen.getByText('Couple’s names to be confirmed')).toBeTruthy();
    expect(screen.getByRole('heading', { name: 'RSVP form pending setup' })).toBeTruthy();
    expect(document.querySelector('iframe')).toBeNull();
    expect(document.querySelector('input, textarea, form')).toBeNull();
    expect(screen.queryByText(/reply received|RSVP received/i)).toBeNull();
  });

  it('switches all page sections to Malay and preserves invitation parameters', async () => {
    history.replaceState(null, '', '/?invite=preview&lang=en#rsvp');
    render(<App />);
    await userEvent.click(screen.getByRole('button', { name: 'Bahasa Melayu' }));
    expect(document.documentElement.lang).toBe('ms');
    expect(screen.queryByText('Pratonton reka bentuk')).toBeNull();
    expect(document.title).toBe('Majlis Perkahwinan | Jemputan');
    expect(screen.getByRole('heading', { name: /Sudi hadir\s+meraikan kami\?/ })).toBeTruthy();
    expect(screen.getByRole('heading', { name: 'Borang RSVP belum tersedia' })).toBeTruthy();
    expect(screen.getByText('Buat tetamu undangan kami')).toBeTruthy();
    expect(localStorage.getItem('wedding-language')).toBe('ms');
    expect(location.search).toContain('invite=preview');
    expect(location.search).toContain('lang=ms');
    expect(location.hash).toBe('#rsvp');
  });

  it('restores the saved language unless a personal link specifies another', () => {
    localStorage.setItem('wedding-language', 'ms');
    const first = render(<App />);
    expect(document.documentElement.lang).toBe('ms');
    first.unmount();
    history.replaceState(null, '', '/?lang=en');
    render(<App />);
    expect(document.documentElement.lang).toBe('en');
  });

  it('still switches language when browser preference storage is blocked', async () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('Storage blocked'); });
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('Storage blocked'); });
    render(<App />);
    await userEvent.click(screen.getByRole('button', { name: 'Bahasa Melayu' }));
    expect(document.documentElement.lang).toBe('ms');
  });

  it('handles unknown or prototype-like invitation IDs and lets guests return to the general invitation', async () => {
    history.replaceState(null, '', '/?invite=__proto__&lang=en');
    render(<App />);
    expect(screen.getByText('We couldn’t match this invitation link.')).toBeTruthy();
    await userEvent.click(screen.getByRole('button', { name: 'View the general invitation' }));
    expect(screen.queryByText('We couldn’t match this invitation link.')).toBeNull();
    expect(new URL(location.href).searchParams.has('invite')).toBe(false);
    expect(location.search).toContain('lang=en');
  });

  it('opens the mobile menu, closes it with Escape, and returns keyboard focus', async () => {
    render(<App />);
    const user = userEvent.setup();
    const menu = document.getElementById('mobile-nav')!;
    await user.click(screen.getByRole('button', { name: 'Menu' }));
    expect(menu.hidden).toBe(false);
    await user.keyboard('{Escape}');
    expect(menu.hidden).toBe(true);
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Menu' }));
    await user.click(screen.getByRole('button', { name: 'Menu' }));
    await user.click(within(menu).getByRole('link', { name: 'Schedule' }));
    expect(menu.hidden).toBe(true);
  });

  it('gives every on-page navigation link a real destination and exposes a keyboard skip link', async () => {
    render(<App />);
    for (const link of document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')) {
      expect(document.getElementById(link.hash.slice(1))).toBeTruthy();
    }
    await userEvent.tab();
    expect(document.activeElement).toBe(screen.getByRole('link', { name: 'Skip to invitation' }));
  });

  it('renders real configuration for event details, directions, dress code, and host contacts', () => {
    wedding.startsAt = '2027-06-01T20:00:00+08:00';
    wedding.dressCode = { en: 'Test dress code', ms: 'Etika pakaian ujian' };
    wedding.venue = { name: { en: 'Test venue', ms: 'Tempat ujian' }, address: { en: 'Test address', ms: 'Alamat ujian' }, mapsUrl: 'https://maps.google.com/?q=test-venue' };
    wedding.hosts = [{ name: 'Test Host', email: 'host@example.com', phone: '+60 12 3456789' }];
    render(<App />);
    expect(screen.getByText('Test dress code')).toBeTruthy();
    const map = screen.getByRole('link', { name: /Open directions/ });
    expect(map.getAttribute('href')).toBe('https://maps.google.com/?q=test-venue');
    expect(map.getAttribute('rel')).toBe('noopener noreferrer');
    expect(screen.getByRole('link', { name: 'Email Test Host' }).getAttribute('href')).toBe('mailto:host@example.com');
    expect(screen.getByRole('link', { name: 'Call Test Host' }).getAttribute('href')).toBe('tel:+60123456789');
  });
});

describe('Google Forms RSVP states', () => {
  it('loads a configured form only after the guest opens it and provides help and an external fallback', async () => {
    wedding.rsvp.formUrl = 'https://docs.google.com/forms/d/e/test-form/viewform';
    render(<Rsvp language="en" config={wedding} />);
    expect(document.querySelector('iframe')).toBeNull();
    await userEvent.click(screen.getByRole('button', { name: 'Open RSVP form' }));
    const frame = screen.getByTitle('Wedding RSVP, English and Bahasa Melayu');
    expect(frame.getAttribute('src')).toContain('embedded=true');
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Close RSVP form' }));
    expect(screen.getByText('Opening the RSVP form…')).toBeTruthy();
    fireEvent.load(frame);
    expect(screen.queryByText('Opening the RSVP form…')).toBeNull();
    expect(screen.getByRole('link', { name: /Open form in a new tab/ }).getAttribute('href')).toBe(wedding.rsvp.formUrl);
    await userEvent.click(screen.getByText('Having trouble with the form?'));
    await userEvent.click(screen.getByRole('button', { name: 'Reload form' }));
    expect(screen.getByText('Opening the RSVP form…')).toBeTruthy();
    expect(screen.queryByText(/reply received|RSVP received/i)).toBeNull();
    await userEvent.click(screen.getByRole('button', { name: 'Close RSVP form' }));
    expect(document.querySelector('iframe')).toBeNull();
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Open RSVP form' }));
  });

  it('shows a fallback when the iframe is slow', async () => {
    vi.useFakeTimers();
    wedding.rsvp.formUrl = 'https://docs.google.com/forms/d/e/test-form/viewform';
    render(<Rsvp language="en" config={wedding} />);
    fireEvent.click(screen.getByRole('button', { name: 'Open RSVP form' }));
    await act(async () => { vi.advanceTimersByTime(12000); });
    expect(screen.getByText('Taking longer than expected? You can open the form in a new tab.')).toBeTruthy();
  });

  it('removes even an already-open embed at the configured RSVP cutoff', async () => {
    vi.useFakeTimers();
    const cutoff = Date.parse('2027-06-01T23:59:00+08:00');
    vi.setSystemTime(cutoff - 500);
    wedding.rsvp = { formUrl: 'https://docs.google.com/forms/d/e/test-form/viewform', deadline: '2027-06-01T23:59:00+08:00' };
    render(<Rsvp language="en" config={wedding} />);
    fireEvent.click(screen.getByRole('button', { name: 'Open RSVP form' }));
    expect(document.querySelector('iframe')).toBeTruthy();
    await act(async () => { vi.advanceTimersByTime(1000); });
    expect(document.querySelector('iframe')).toBeNull();
    expect(screen.getByRole('heading', { name: 'The RSVP deadline has passed' })).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Contact the hosts' }).getAttribute('href')).toBe('#contact');
  });

  it('keeps invalid form configuration or an invalid deadline from opening the form', () => {
    wedding.rsvp.formUrl = 'https://forms.gle/test-short-link';
    const first = render(<Rsvp language="en" config={wedding} />);
    expect(screen.getByRole('alert')).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Open RSVP form' })).toBeNull();
    first.unmount();
    wedding.rsvp = { formUrl: 'https://docs.google.com/forms/d/e/test-form/viewform', deadline: '2027-02-31T12:00:00Z' };
    render(<Rsvp language="en" config={wedding} />);
    expect(screen.getByRole('alert')).toBeTruthy();
    expect(document.querySelector('iframe')).toBeNull();
  });
});
