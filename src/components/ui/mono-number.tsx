/** JetBrains Mono gives every character 0.6em; the body tracking takes 0.03em off each. */
const ADVANCE_EM = 0.6 - 0.03;

/**
 * A number in JetBrains Mono inside running text ("6 min read"). Its width is fixed from the character count, so the
 * words after it do not move while the fallback font shows or when the real font swaps in.
 */
export default function MonoNumber({ value }: { value: number | string }) {
  return (
    <span
      style={{ width: `${String(value).length * ADVANCE_EM}em` }}
      className="inline-block font-mono tracking-[-0.03em] whitespace-nowrap"
    >
      {value}
    </span>
  );
}
