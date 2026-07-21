import React from 'react';
import { render, screen } from '@testing-library/react';
import SiteHeader from './components/SiteHeader';
import Footer from './components/Footer';

// SiteHeader and Footer have no router dependency, so they're straightforward to test.
// Full App rendering is skipped because react-router-dom v7 uses ES module
// exports that CRA's Jest resolver doesn't support without ejecting.

describe('SiteHeader', () => {
  test('renders the site name', () => {
    render(<SiteHeader />);
    expect(screen.getByRole('heading', { name: /the blind chef/i })).toBeInTheDocument();
  });

  test('renders the tagline', () => {
    render(<SiteHeader />);
    expect(screen.getByText(/accessible recipes for everyone/i)).toBeInTheDocument();
  });

  test('wraps content in a <header> landmark', () => {
    render(<SiteHeader />);
    expect(screen.getByRole('banner')).toBeInTheDocument();
  });
});

describe('Footer', () => {
  test('renders the footer landmark', () => {
    render(<Footer />);
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });

  test('renders a link to the developer site', () => {
    render(<Footer />);
    const link = screen.getByRole('link', { name: /allie/i });
    expect(link).toHaveAttribute('href', 'https://allie.me');
  });

  test('renders the copyright line', () => {
    render(<Footer />);
    expect(screen.getByText(/the blind chef/i)).toBeInTheDocument();
  });
});
