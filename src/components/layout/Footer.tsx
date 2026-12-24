import { site } from '@/config/site';

const CHANNELS = [
  { label: 'WhatsApp', href: site.whatsapp },
  { label: 'LinkedIn', href: site.linkedin },
  { label: 'GitHub', href: site.github },
  { label: 'Instagram', href: site.instagram },
  { label: 'TikTok', href: site.tiktok },
];

export function Footer() {
  return (
    <footer id="contact" className="studio relative [--pool-x:82%]">
      <div className="shell flex min-h-svh flex-col justify-between gap-block pt-section pb-8">
        <h2 className="max-w-[13ch] text-[clamp(3rem,9.4vw,11rem)] leading-none">
          Give me something hard to build.
        </h2>
        <div className="grid gap-block">
          <div className="grid-page items-end gap-y-10">
            <p className="max-w-[44ch] text-lead text-white/75 lg:col-span-6">
              I am open to remote senior front end and full stack roles, and I am based in{' '}
              {site.location}. I am happy to do a take-home task, or to walk you through any project
              on this site, line by line.
            </p>
            <div className="lg:col-span-5 lg:col-start-8 lg:justify-self-end">
              <a href={`mailto:${site.email}`} className="button button-white">
                Email me
              </a>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-4 border-t border-white/15 pt-7">
            <p className="text-white/60">{site.email}</p>
            <ul className="flex flex-wrap gap-x-8 gap-y-3">
              {CHANNELS.map((channel) => (
                <li key={channel.label}>
                  <a href={channel.href} target="_blank" rel="noreferrer" className="drawn pb-0.5">
                    {channel.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
