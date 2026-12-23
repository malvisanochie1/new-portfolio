import { site } from '@/config/site';

const CHANNELS = [
  { label: 'WhatsApp', href: site.whatsapp },
  { label: 'LinkedIn', href: site.linkedin },
  { label: 'GitHub', href: site.github },
];

export function Footer() {
  return (
    <footer id="contact" className="bg-ink text-snow">
      <div className="shell grid gap-14 pt-24 pb-10 md:pt-36">
        <div className="grid gap-8">
          <h2 className="max-w-[14ch] text-[clamp(2.75rem,8.5vw,7.5rem)]">
            Give me something hard to build.
          </h2>
          <p className="max-w-[46ch] text-lg text-snow/75">
            I am open to full stack roles, remote or in Nigeria. I am happy to do a take-home task,
            or to walk you through any project on this site, line by line.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
          <a href={`mailto:${site.email}`} className="button bg-snow text-ink hover:bg-white">
            Email me
          </a>
          {CHANNELS.map((channel) => (
            <a
              key={channel.label}
              href={channel.href}
              target="_blank"
              rel="noreferrer"
              className="text-link py-2"
            >
              {channel.label}
            </a>
          ))}
        </div>
        <p className="border-t border-snow/15 pt-6 text-sm text-snow/60">
          {site.name}, {site.role.toLowerCase()}. {site.email}
        </p>
      </div>
    </footer>
  );
}
