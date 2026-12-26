import { beforeEach, describe, expect, it } from 'vitest';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@/i18n';
import { setAppLanguage } from '@/i18n';
import { App } from '@/app/App';

beforeEach(() => {
  window.localStorage.clear();
  setAppLanguage('en');
  window.history.pushState({}, '', '/');
});

describe('PACE MAGAZINE — Critical QA Flows', () => {
  it('renders homepage with hero, primary nav links, and demo notice', async () => {
    render(<App />);
    expect(
      await screen.findByText(/Inside the Modern Negative Split/i),
    ).toBeInTheDocument();

    const primaryNav = screen.getByRole('navigation', { name: 'Primary' });
    expect(within(primaryNav).getByRole('link', { name: 'News' })).toBeInTheDocument();
    expect(within(primaryNav).getByRole('link', { name: 'Events' })).toBeInTheDocument();
    expect(within(primaryNav).getByRole('link', { name: 'Gear' })).toBeInTheDocument();
    expect(screen.getByText('DEMO EDITION')).toBeInTheDocument();
  });

  it('switches language between EN and FR and persists in LocalStorage', async () => {
    const user = userEvent.setup();
    render(<App />);
    await screen.findByText(/Inside the Modern Negative Split/i);

    await user.click(screen.getByRole('button', { name: 'FR' }));

    const primaryNav = screen.getByRole('navigation', { name: 'Primary' });
    await waitFor(() => {
      expect(within(primaryNav).getByRole('link', { name: 'Actualités' })).toBeInTheDocument();
    });
    expect(within(primaryNav).getByRole('link', { name: 'Événements' })).toBeInTheDocument();
    expect(window.localStorage.getItem('pace_magazine_lang')).toBe('"fr"');
  });

  it('persists article bookmark in LocalStorage and displays it on /bookmarks', async () => {
    const user = userEvent.setup();
    render(<App />);
    await screen.findByText(/Inside the Modern Negative Split/i);

    const saveButtons = screen.getAllByRole('button', { name: /^save$/i });
    await user.click(saveButtons[0]!);

    expect(window.localStorage.getItem('pace_magazine_bookmarks')).toContain(
      'art-01',
    );

    const header = screen.getByRole('banner');
    await user.click(within(header).getByRole('link', { name: 'Saved' }));

    expect(
      await screen.findByText(/Saved Reading List & Gear/i),
    ).toBeInTheDocument();
    expect(
      await screen.findByText(/Inside the Modern Negative Split/i),
    ).toBeInTheDocument();
  });

  it('opens global search modal, filters results, and closes with Escape', async () => {
    const user = userEvent.setup();
    render(<App />);
    await screen.findByText(/Inside the Modern Negative Split/i);

    await user.click(screen.getByRole('button', { name: 'Search' }));

    const dialog = await screen.findByRole('dialog');
    expect(dialog).toBeInTheDocument();

    const searchInput = within(dialog).getByRole('searchbox');
    await user.type(searchInput, 'Carbon');

    expect(
      await within(dialog).findByText(/Carbon Plate Geometry/i),
    ).toBeInTheDocument();

    await user.keyboard('{Escape}');
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
  });

  it('renders article detail route with content and prev/next navigation', async () => {
    window.history.pushState(
      {},
      '',
      '/article/super-shoe-geometry-2027-preview',
    );
    render(<App />);

    expect(
      await screen.findByRole('heading', {
        name: /Carbon Plate Geometry vs\. Foam Density/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Beyond pure rebound/i)).toBeInTheDocument();
    expect(screen.getByText(/Previous Story/i)).toBeInTheDocument();
    expect(screen.getByText(/Next Story/i)).toBeInTheDocument();
  });

  it('renders events page and filters by distance', async () => {
    window.history.pushState({}, '', '/events');
    const user = userEvent.setup();
    render(<App />);

    expect(
      await screen.findByText(/Paris Spring Marathon/i),
    ).toBeInTheDocument();

    await user.selectOptions(
      screen.getByLabelText('Distance'),
      'ultra',
    );

    expect(screen.queryByText(/Paris Spring Marathon/i)).not.toBeInTheDocument();
    expect(screen.getByText(/Mont-Blanc Alpine 100K/i)).toBeInTheDocument();
  });

  it('renders 404 page for unknown routes', async () => {
    window.history.pushState({}, '', '/route-that-does-not-exist');
    render(<App />);

    expect(await screen.findByText('404')).toBeInTheDocument();
    expect(
      screen.getByText(/This page isn't on the route/i),
    ).toBeInTheDocument();
  });
});
