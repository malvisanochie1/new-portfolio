'use client';

import Link from 'next/link';
import { site } from '@/config/site';
import { useHeaderMode, type HeaderMode } from './use-header-mode';

const LINKS = [
  { href: '/#work', label: 'Work', isAlwaysShown: true },
  { href: '/#solved', label: 'Problems solved', isAlwaysShown: false },
  { href: '/#about', label: 'About', isAlwaysShown: true },
  { href: '#contact', label: 'Contact', isAlwaysShown: true },
];

const MODE_STYLES: Record<HeaderMode, string> = {
  stage: 'py-6 text-white md:py-9',
  hidden: '-translate-y-full bg-white py-5 text-ink focus-within:translate-y-0',
  bar: 'bg-white py-5 text-ink',
};

export function Header() {
  const mode = useHeaderMode();
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-transform duration-700 ease-land ${MODE_STYLES[mode]}`}
    >
      <div className="shell flex items-center justify-between">
        <Link href="/" className="drawn pb-0.5">
          {site.name}
        </Link>
        <nav aria-label="Main" className="flex gap-4 sm:gap-5 md:gap-10">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`drawn pb-0.5 ${link.isAlwaysShown ? '' : 'hidden md:block'}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
