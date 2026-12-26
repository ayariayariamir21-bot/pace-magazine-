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

describe('Phase 05 — International Events & Gear', () => {
  it('filters events by discipline and saves event bookmarks to LocalStorage', async () => {
    window.history.pushState({}, '', '/events');
    const user = userEvent.setup();
    render(<App />);

    expect(
      await screen.findByText(/Paris Spring Marathon/i),
    ).toBeInTheDocument();

    // Filter to Ultra-Trail discipline
    await user.click(screen.getByRole('button', { name: 'Ultra-Trail' }));
    expect(screen.queryByText(/Paris Spring Marathon/i)).not.toBeInTheDocument();
    expect(screen.getByText(/Mont-Blanc Alpine 100K/i)).toBeInTheDocument();

    // Bookmark the ultra event
    await user.click(screen.getByRole('button', { name: /save event/i }));
    expect(
      window.localStorage.getItem('pace_magazine_event_bookmarks'),
    ).toContain('evt-02');

    // Open Bookmarks page and switch to Saved Events tab
    const header = screen.getByRole('banner');
    await user.click(within(header).getByRole('link', { name: 'Saved' }));
    await user.click(
      await screen.findByRole('button', { name: /Saved Events \(1\)/i }),
    );

    expect(
      await screen.findByText(/Mont-Blanc Alpine 100K/i),
    ).toBeInTheDocument();
  });

  it('filters gear by category and brand, and supports side-by-side comparison', async () => {
    window.history.pushState({}, '', '/gear');
    const user = userEvent.setup();
    render(<App />);

    expect(
      await screen.findByText(/Aero Carbon Pro/i),
    ).toBeInTheDocument();

    // Filter by Trail Shoes category
    await user.click(screen.getByRole('button', { name: 'Trail Shoes' }));
    expect(screen.getByText(/Summit Grip Trail/i)).toBeInTheDocument();
    expect(screen.queryByText(/Aero Carbon Pro/i)).not.toBeInTheDocument();

    // Switch back to All Gear and compare two products
    await user.click(screen.getByRole('button', { name: 'All Gear' }));
    const compareButtons = screen.getAllByRole('button', { name: /^compare$/i });
    await user.click(compareButtons[0]!);
    await user.click(compareButtons[1]!);

    const comparePanel = await screen.findByRole('region', {
      name: /Product Comparison/i,
    });
    expect(within(comparePanel).getByText(/2\/3/)).toBeInTheDocument();
    expect(within(comparePanel).getByText(/Aero Carbon Pro/i)).toBeInTheDocument();

    // Clear comparison
    await user.click(
      within(comparePanel).getByRole('button', { name: /clear selection/i }),
    );
    expect(
      screen.queryByRole('region', { name: /Product Comparison/i }),
    ).not.toBeInTheDocument();
  });

  it('renders product detail page with pros, cons, and specifications', async () => {
    window.history.pushState({}, '', '/gear/summit-grip-trail-concept-demo');
    render(<App />);

    expect(
      await screen.findByRole('heading', { name: /Summit Grip Trail/i }),
    ).toBeInTheDocument();
    expect(screen.getByText('Pros')).toBeInTheDocument();
    expect(screen.getByText('Cons')).toBeInTheDocument();
    expect(screen.getByText(/4\.5 mm/i)).toBeInTheDocument();
  });
});
