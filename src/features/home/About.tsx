import { site } from '@/config/site';
import { background, toolkit } from '@/content/home';
import { projects } from '@/content/projects';

const FIGURES = [
  { value: '4', unit: 'years', label: 'Building for the web and for phones' },
  { value: String(projects.length), unit: 'projects', label: 'Each told in full on this site' },
  { value: '3', unit: 'platforms', label: 'Web, Android and iOS' },
  { value: '1', unit: 'habit', label: 'Writing down what broke, and the fix' },
];

/** Oldest first, so the road reads from left to right. */
const ROAD = [...background].reverse().map((entry) => {
  const [title, ...rest] = entry.title.split(', ');
  return {
    period: entry.period,
    title,
    place: rest.join(', '),
    isCurrent: entry.period.endsWith('now'),
  };
});

export function About() {
  return (
    <section id="about" className="shell grid gap-block py-section">
      <div className="grid-page gap-y-8">
        <p className="hud flex items-center gap-3 text-quiet lg:col-span-3">
          <span aria-hidden className="size-1.5 rotate-45 bg-ink" />
          About
        </p>
        <div className="grid gap-8 lg:col-span-9">
          <h2 className="max-w-[22ch] text-title">
            I started on the front end, and kept following each product further back.
          </h2>
          <div className="grid gap-6 text-lead text-quiet md:grid-cols-2 md:gap-[clamp(2rem,5vw,6rem)]">
            <p>
              I am a senior front end engineer from Nigeria. I began by turning designs into
              websites, then kept going until I was building the APIs, the databases and the servers
              behind them too.
            </p>
            <p>
              Web is my home. Mobile is where I am growing: several projects here are Android apps
              running on real phones. I work remotely from {site.location}.
            </p>
          </div>
        </div>
      </div>

      <dl className="grid grid-cols-2 border-t border-line lg:grid-cols-4">
        {FIGURES.map((figure, index) => (
          <div
            key={figure.unit}
            className={`grid content-start gap-3 border-b border-line py-8 pr-6 lg:border-b-0 lg:py-10 ${index > 0 ? 'lg:border-l lg:pl-8' : ''} ${index % 2 ? 'max-lg:border-l max-lg:pl-6' : ''}`}
          >
            <dt className="order-2 max-w-[22ch] text-quiet">{figure.label}</dt>
            <dd className="order-1 flex items-baseline gap-3">
              <span className="text-[clamp(3.5rem,7vw,7.5rem)] leading-none tracking-[-0.03em]">
                {figure.value}
              </span>
              <span className="hud text-quiet">{figure.unit}</span>
            </dd>
          </div>
        ))}
      </dl>

      <div className="grid gap-8">
        <h3 className="hud text-quiet">The road so far</h3>
        <ol className="grid md:grid-cols-3">
          {ROAD.map((stop) => (
            <li key={stop.title} className="road-stop" data-current={stop.isCurrent}>
              <span aria-hidden className="road-dot" />
              <span className="hud flex flex-wrap items-center gap-x-3 text-quiet">
                {stop.period}
                <span className="rounded-full border border-line px-2.5 py-0.5 text-ink">
                  {stop.isCurrent ? 'Work, current' : 'Study'}
                </span>
              </span>
              <span className="text-heading">{stop.title}</span>
              <span className="text-quiet">{stop.place}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="grid gap-8">
        <h3 className="hud text-quiet">Tools I reach for</h3>
        <dl className="grid grid-cols-2 gap-x-8 gap-y-10 border-t border-line pt-8 md:grid-cols-3 lg:grid-cols-5">
          {toolkit.map((group) => (
            <div key={group.area} className="grid content-start gap-3">
              <dt className="text-lead">{group.area}</dt>
              <dd>
                <ul className="grid gap-1 text-quiet">
                  {group.tools.split(', ').map((tool) => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
