import React, { useEffect, useState } from 'react';
import { LOGO_URL } from '../data/agencyData';

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileMenuOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Work', href: '#work' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 z-50 w-full border-b border-outline/10 bg-surface">
      <div className="mx-auto flex h-[4.5rem] max-w-[1440px] items-center justify-between px-margin-mobile lg:h-[5.25rem] lg:px-margin-desktop">
        <a href="#" className="flex shrink-0 items-center" aria-label="Elevate Info home">
          <img
            alt="Elevate Info logo"
            className="h-12 w-auto max-w-[200px] object-contain object-left sm:h-14 sm:max-w-[240px] lg:h-16 lg:max-w-[280px]"
            src={LOGO_URL}
          />
        </a>

        <nav className="hidden items-center gap-gutter md:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-body-md text-on-surface-variant transition-colors hover:text-on-surface"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4 sm:gap-6">
          <a
            href="#contact"
            className="btn-navy hidden sm:inline-flex"
          >
            Start a Project
          </a>
          <button
            type="button"
            className="flex h-8 w-8 items-center justify-center text-on-surface md:hidden"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            <span className="material-symbols-outlined text-[22px]">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-nav"
          className="border-t border-outline/10 bg-surface px-margin-mobile py-4 md:hidden"
          aria-label="Mobile"
        >
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="block text-body-md text-on-surface-variant transition-colors hover:text-on-surface"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contact"
                className="btn-navy inline-flex"
                onClick={() => setMobileMenuOpen(false)}
              >
                Start a Project
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
};
