import Image from 'next/image';
import { background, toolkit } from '@/content/home';

export function About() {
  return (
    <section id="about" className="shell grid-page gap-y-block py-section">
      <div className="lg:col-span-5">
        <Image
          src="/malvis.webp"
          alt="Chisom Malvis"
          width={720}
          height={800}
          sizes="(max-width: 1024px) 100vw, 40vw"
          className="w-full max-w-lg"
        />
      </div>
      <div className="grid content-between gap-block lg:col-span-6 lg:col-start-7">
        <div className="grid gap-7 text-heading leading-[1.36]">
          <p>
            I am a senior front end engineer from Nigeria. I started on the frontend, turning
            designs into websites, and kept following each product further back until I was building
            all of it.
          </p>
          <p className="text-quiet">
            Web is my home. Mobile is where I am growing: several projects here are Android apps
            running on real phones.
          </p>
        </div>
        <div className="grid gap-12">
          <dl className="border-b border-line">
            {toolkit.map((group) => (
              <div
                key={group.area}
                className="grid gap-1 border-t border-line py-5 sm:grid-cols-[10rem_1fr]"
              >
                <dt className="text-quiet">{group.area}</dt>
                <dd>{group.tools}</dd>
              </div>
            ))}
          </dl>
          <dl className="grid gap-5">
            {background.map((entry) => (
              <div key={entry.title} className="grid gap-1 sm:grid-cols-[10rem_1fr]">
                <dt className="text-quiet">{entry.period}</dt>
                <dd>{entry.title}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
