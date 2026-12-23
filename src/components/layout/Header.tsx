import Link from 'next/link';
import { site } from '@/config/site';

const LINKS = [
  { href: '/#work', label: 'Work', isAlwaysShown: true },
  { href: '/#solved', label: 'Problems solved', isAlwaysShown: false },
  { href: '/#about', label: 'About', isAlwaysShown: false },
  { href: '/#contact', label: 'Contact', isAlwaysShown: true },
];

export function Header() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 pt-4">
      <div className="shell flex items-center justify-between gap-4">
        <Link
          href="/"
          className="pointer-events-auto rounded-full bg-white/70 px-5 py-3 font-display leading-none font-semibold tracking-tight shadow-[inset_0_0_0_1px_rgb(12_20_36/0.07)] backdrop-blur-xl"
        >
          {site.name}
        </Link>
        <nav
          aria-label="Main"
          className="pointer-events-auto flex rounded-full bg-white/70 p-1 shadow-[inset_0_0_0_1px_rgb(12_20_36/0.07)] backdrop-blur-xl"
        >
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-full px-4 py-2.5 text-[0.95rem] leading-none transition-colors duration-500 ease-calm hover:bg-ink hover:text-snow ${link.isAlwaysShown ? '' : 'hidden md:block'}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
