import { site } from '@/config/site';
import { background, toolkit } from '@/content/home';
import { SkillStack } from './SkillStack';

const LAYERS = toolkit.map((group) => ({
  area: group.area,
  tools: group.tools.split(', '),
}));

const FIGURES = [
  { value: '4', unit: 'years', label: 'Building for the web and for phones' },
  { value: '100+', unit: 'repos', label: 'On GitHub, from client sites to full products' },
  { value: '3', unit: 'platforms', label: 'Web, Android and iOS' },
  { value: '1', unit: 'habit', label: 'Writing down what broke, and the fix' },
];

/** Oldest first, so the road reads from left to right. */
const ROAD = [...background].reverse().map((entry) => {
  const [title, ...rest] = entry.title.split(', ');
  const isStudy = title.includes('Diploma');
  const isCurrent = entry.period.endsWith('now');
  return {
    period: entry.period,
    title,
    place: rest.join(', '),
    isCurrent,
    kind: isStudy ? 'Study' : isCurrent ? 'Work, current' : 'Work',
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

        <dl className="figures">
          {FIGURES.map((figure) => (
            <div key={figure.unit} className="figure">
              <dt className="order-2 text-white/55">{figure.label}</dt>
              <dd className="order-1 flex items-baseline gap-3">
                <span className="figure-value">{figure.value}</span>
                <span className="hud text-white/55">{figure.unit}</span>
              </dd>
            </div>
          ))}
        </dl>

        <div className="grid gap-8">
          <h3 className="hud text-white/60">The road so far</h3>
          <ol className="road">
            {ROAD.map((stop) => (
              <li key={stop.title} className="road-stop" data-current={stop.isCurrent}>
                <span className="hud text-white/55">{stop.period}</span>
                <span className="text-heading">{stop.title}</span>
                <span className="text-white/55">{stop.place}</span>
                <span className="hud road-kind">{stop.kind}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
