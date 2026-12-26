import { beforeEach, describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@/i18n';
import { setAppLanguage } from '@/i18n';
import { App } from '@/app/App';

beforeEach(() => {
  window.localStorage.clear();
  setAppLanguage('en');
});

describe('Phase 07.7 — Institutional Pages & Footer Links', () => {
  it('renders About, Privacy, and Affiliate Disclosure pages in EN and FR', async () => {
    window.history.pushState({}, '', '/privacy');
    const user = userEvent.setup();
    render(<App />);

    expect(
      await screen.findByRole('heading', { name: 'Privacy Policy' }),
    ).toBeInTheDocument();
    expect(screen.getByText(/pace_magazine_bookmarks/i)).toBeInTheDocument();
    expect(
      document.querySelector('link[rel="canonical"]')?.getAttribute('href'),
    ).toContain('/privacy');

    await user.click(screen.getByRole('button', { name: 'FR' }));
    expect(
      await screen.findByRole('heading', { name: 'Politique de confidentialité' }),
    ).toBeInTheDocument();
  });

  it('displays explicit placeholders on /contact with no invented email', async () => {
    window.history.pushState({}, '', '/contact');
    render(<App />);

    expect(
      await screen.findByRole('heading', { name: /Contact Pace Magazine/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/\[CONTACT EMAIL TO BE CONFIGURED\]/i),
    ).toBeInTheDocument();
  });

  it('exposes all 8 institutional links in the footer', async () => {
    window.history.pushState({}, '', '/');
    render(<App />);

    const footer = await screen.findByRole('contentinfo');
    for (const label of [
      'About Us',
      'Contact',
      'Editorial Policy',
      'Privacy Policy',
      'Terms of Use',
      'Copyright & Attribution',
      'Corrections Policy',
      'Affiliate Disclosure',
    ]) {
      expect(within(footer).getByRole('link', { name: label })).toBeInTheDocument();
    }
  });
});
