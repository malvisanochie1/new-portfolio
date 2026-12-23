import Image from 'next/image';
import { Reveal } from '@/components/ui/Reveal';
import { approach, background, toolkit } from '@/content/home';

export function About() {
  return (
    <section id="about" className="shell grid gap-24 py-24 md:gap-36 md:py-36">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <h2 className="max-w-[9ch] text-[clamp(2.75rem,7vw,6rem)]">How I work</h2>
        <ul className="grid gap-10">
          {approach.map((item) => (
            <li key={item.title}>
              <Reveal className="grid gap-2">
                <h3 className="text-2xl leading-tight md:text-3xl">{item.title}</h3>
                <p className="max-w-[56ch] text-slate">{item.body}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <Image
          src="/malvis.webp"
          alt="Chisom Malvis"
          width={720}
          height={800}
          sizes="(max-width: 1024px) 100vw, 34rem"
          className="w-full max-w-md rounded-3xl"
        />
        <div className="grid content-start gap-10">
          <div className="grid gap-5 text-xl leading-relaxed">
            <p>
              I am a full stack engineer from Nigeria. I started on the frontend, turning designs
              into websites, and kept following each product further back until I was building all
              of it.
            </p>
            <p>
              Web is my home. Mobile is where I am growing: several projects here are Android apps
              running on real phones.
            </p>
          </div>
          <dl className="grid border-b border-line">
            {toolkit.map((group) => (
              <div
                key={group.area}
                className="grid gap-1 border-t border-line py-4 sm:grid-cols-[9rem_1fr]"
              >
                <dt className="text-slate">{group.area}</dt>
                <dd>{group.tools}</dd>
              </div>
            ))}
          </dl>
          <dl className="grid gap-4">
            {background.map((entry) => (
              <div key={entry.title} className="grid gap-1 sm:grid-cols-[9rem_1fr]">
                <dt className="text-slate">{entry.period}</dt>
                <dd>{entry.title}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
