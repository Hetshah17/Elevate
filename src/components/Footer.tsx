import React from 'react';
import { LOGO_URL } from '../data/agencyData';

const SOCIALS = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
        <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8.5h4V23h-4V8.5zM8.5 8.5h3.8v2h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V23h-4v-6.6c0-1.57-.03-3.6-2.2-3.6-2.2 0-2.54 1.72-2.54 3.49V23h-4V8.5z" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
        <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.05.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.05.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.8 3.8 0 0 1-1.38-.9 3.8 3.8 0 0 1-.9-1.38c-.16-.42-.36-1.05-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.05-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16zm0 1.8c-3.15 0-3.52.01-4.76.07-.98.04-1.51.21-1.86.35-.47.18-.8.4-1.15.75-.35.35-.57.68-.75 1.15-.14.35-.3.88-.35 1.86-.06 1.24-.07 1.61-.07 4.76s.01 3.52.07 4.76c.04.98.21 1.51.35 1.86.18.47.4.8.75 1.15.35.35.68.57 1.15.75.35.14.88.3 1.86.35 1.24.06 1.61.07 4.76.07s3.52-.01 4.76-.07c.98-.04 1.51-.21 1.86-.35.47-.18.8-.4 1.15-.75.35-.35.57-.68.75-1.15.14-.35.3-.88.35-1.86.06-1.24.07-1.61.07-4.76s-.01-3.52-.07-4.76c-.04-.98-.21-1.51-.35-1.86a2.1 2.1 0 0 0-.75-1.15 2.1 2.1 0 0 0-1.15-.75c-.35-.14-.88-.3-1.86-.35-1.24-.06-1.61-.07-4.76-.07z" />
        <path d="M12 6.86A5.14 5.14 0 1 0 12 17.14 5.14 5.14 0 0 0 12 6.86zm0 8.48A3.34 3.34 0 1 1 12 8.66a3.34 3.34 0 0 1 0 6.68zM18.41 6.66a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 0 1 2.4 0z" />
      </svg>
    ),
  },
] as const;

interface FooterProps {
  onNavigate: (
    page: 'home' | 'services' | 'portfolio',
    hash?: string,
    category?: 'all' | 'ai' | 'software' | 'integrations' | 'analytics'
  ) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer relative isolate w-full overflow-hidden border-t border-outline/10 bg-surface">
      <div className="hero-noise pointer-events-none absolute inset-0 opacity-[0.18]" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-margin-mobile py-10 lg:px-margin-desktop lg:py-12">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-flex shrink-0 items-center cursor-pointer"
              aria-label="Elevate Info home"
            >
              <img
                alt="Elevate Info"
                className="h-10 w-auto max-w-[210px] object-contain object-left sm:h-11 sm:max-w-[230px]"
                src={LOGO_URL}
              />
            </a>
            <p className="max-w-[28ch] text-[13px] leading-[1.55] text-on-surface-variant sm:border-l sm:border-outline/15 sm:pl-6">
              AI systems and enterprise software, built for production.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            {SOCIALS.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="footer-social"
              >
                {social.icon}
              </a>
            ))}
            <a href="mailto:hello@elevate.info" className="footer-social" aria-label="Email">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                mail
              </span>
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-outline/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-outline">
            © {year} Elevate Info
          </p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home', '#contact');
            }}
            className="text-[13px] text-on-surface-variant transition-colors hover:text-primary cursor-pointer"
          >
            Start a project
          </a>
        </div>
      </div>
    </footer>
  );
};
