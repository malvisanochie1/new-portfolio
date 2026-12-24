import type { CSSProperties } from 'react';
import { site } from '@/config/site';
import { background, toolkit } from '@/content/home';
import { projects } from '@/content/projects';
import { SkillStack } from './SkillStack';

/** One colour for each layer of the toolkit, borrowed from the projects. */
const COLORS = ['#f2685a', '#7c45f0', '#14b383', '#1e9db3', '#e39a1f'];

const LAYERS = toolkit.map((group, index) => ({
  area: group.area,
  tools: group.tools.split(', '),
  color: COLORS[index % COLORS.length],
}));

const FIGURES = [
  { value: '4', unit: 'years', label: 'Building for the web and for phones' },
  { value: String(projects.length), unit: 'projects', label: 'Each told in full on this site' },
  { value: '3', unit: 'platforms', label: 'Web, Android and iOS' },
  { value: '1', unit: 'habit', label: 'Writing down what broke, and the fix' },
];

/** Oldest first, so the road reads from left to right. */
const ROAD = [...background].reverse().map((entry, index) => {
  const [title, ...rest] = entry.title.split(', ');
  return {
    period: entry.period,
    title,
    place: rest.join(', '),
    isCurrent: entry.period.endsWith('now'),
    isStudy: title.includes('Diploma'),
    color: COLORS[(index + 2) % COLORS.length],
  };
});

export function About() {
  return (
    <section id="about" className="px-[clamp(0.75rem,2vw,2rem)] py-section">
      <div className="about-panel studio">
        <div className="grid items-center gap-block lg:grid-cols-2">
          <div className="grid gap-8">
            <p className="hud flex items-center gap-3 text-white/60">
              <span aria-hidden className="size-1.5 rotate-45 bg-white" />
              About
            </p>
            <h2 className="max-w-[16ch] text-[clamp(2.25rem,4.4vw,4.75rem)] leading-[1.04]">
              I started on the front end, and kept following each product further back.
            </h2>
            <div className="grid max-w-[34rem] gap-5 text-lead text-white/65">
              <p>
                I am a senior front end engineer from Nigeria. I began by turning designs into
                websites, then kept going until I was building the APIs, the databases and the
                servers behind them too.
              </p>
              <p>
                Web is my home, and mobile is where I am growing. I work remotely from{' '}
                {site.location}.
              </p>
            </div>
          </div>
          <SkillStack layers={LAYERS} />
        </div>

        <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {FIGURES.map((figure, index) => (
            <div
              key={figure.unit}
              className="tile"
              style={{ '--color': COLORS[index % COLORS.length] } as CSSProperties}
            >
              <dt className="order-2 text-white/60">{figure.label}</dt>
              <dd className="order-1 flex items-baseline gap-3">
                <span className="tile-value">{figure.value}</span>
                <span className="hud text-white/60">{figure.unit}</span>
              </dd>
            </div>
          ))}
        </dl>

        <div className="grid gap-6">
          <h3 className="hud text-white/60">The road so far</h3>
          <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {ROAD.map((stop) => (
              <li
                key={stop.title}
                className="tile tile-road"
                data-current={stop.isCurrent}
                style={{ '--color': stop.color } as CSSProperties}
              >
                <span className="hud flex flex-wrap items-center justify-between gap-2 text-white/60">
                  {stop.period}
                  <span className="road-tag">
                    {stop.isStudy ? 'Study' : stop.isCurrent ? 'Work, current' : 'Work'}
                  </span>
                </span>
                <span className="text-heading">{stop.title}</span>
                <span className="text-white/60">{stop.place}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
