import type { ReactNode } from 'react';
import type { SectionId } from './sections';

interface SectionProps {
  id: SectionId;
  title: string;
  children: ReactNode;
}

export function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} className="grid gap-8 md:gap-10">
      <h2 className="max-w-[18ch] text-[clamp(2.1rem,4.6vw,3.75rem)]">{title}</h2>
      {children}
    </section>
  );
}
