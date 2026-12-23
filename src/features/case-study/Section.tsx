import type { ReactNode } from 'react';

interface SectionProps {
  id: string;
  title: string;
  children: ReactNode;
}

/** The title keeps its place on the left while its content passes on the right. */
export function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} className="grid-page scroll-mt-28 gap-y-10 border-t border-line pt-9 md:pt-12">
      <div className="lg:col-span-4">
        <h2 className="text-heading lg:sticky lg:top-28">{title}</h2>
      </div>
      <div className="min-w-0 lg:col-span-8">{children}</div>
    </section>
  );
}
