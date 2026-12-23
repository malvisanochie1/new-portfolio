import { Fragment, type CSSProperties } from 'react';

interface RisingTextProps {
  text: string;
  /** Milliseconds before the first letter moves. */
  start?: number;
  /** Puts each word on its own line on narrow screens. */
  breaksOnPhone?: boolean;
}

export function RisingText({ text, start = 0, breaksOnPhone = false }: RisingTextProps) {
  const words = text.split(' ');
  const firstLetter = words.map((_, index) => words.slice(0, index).join('').length);
  return (
    <span style={{ '--start': `${start}ms` } as CSSProperties}>
      <span className="sr-only">{text}</span>
      {words.map((word, wordIndex) => (
        <Fragment key={word}>
          {wordIndex > 0 && (breaksOnPhone ? <br aria-hidden className="md:hidden" /> : null)}
          {wordIndex > 0 && ' '}
          <span aria-hidden className="rise">
            {[...word].map((letter, index) => (
              <span
                key={`${letter}${index}`}
                style={{ '--letter': firstLetter[wordIndex] + index } as CSSProperties}
              >
                {letter}
              </span>
            ))}
          </span>
        </Fragment>
      ))}
    </span>
  );
}
