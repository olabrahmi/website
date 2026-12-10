'use client';

import { useEffect, useState } from 'react';

import { formatLocalTime } from '@/utils/format-local-time';

/*
 * DM Sans from Google Fonts has no tabular figures, so `tabular-nums` does nothing and the clock changed width every
 * second ("11:11:11" is 2.2em narrower than "00:00:00"). Each digit, and each dash of the placeholder, gets a cell as
 * wide as DM Sans's widest digit, "0" (0.654em at the body tracking). The whole time gets a box as wide as
 * "00:00:00 AM" (5.95em). Both are in em, so they hold with the fallback font, with DM Sans, and on every tick.
 * Re-measure if the font changes.
 */
const DIGIT_EM = 0.655;
const TIME_EM = 5.95;

function Ticking({ text }: { text: string }) {
  return (
    <span style={{ width: `${TIME_EM}em` }} className="inline-block text-left whitespace-nowrap">
      {[...text].map((char, index) =>
        /[\d-]/.test(char) ? (
          <span key={index} style={{ width: `${DIGIT_EM}em` }} className="inline-block text-center">
            {char}
          </span>
        ) : (
          char
        ),
      )}
    </span>
  );
}

export default function LocalTime() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setTime(formatLocalTime());
    const first = setTimeout(tick, 0);
    const interval = setInterval(tick, 1000);

    return () => {
      clearTimeout(first);
      clearInterval(interval);
    };
  }, []);

  return (
    <span className="text-ink-muted text-sm">
      Local Time:{' '}
      <span aria-live="off">
        <Ticking text={time ?? '--:--:-- --'} />
      </span>
    </span>
  );
}
