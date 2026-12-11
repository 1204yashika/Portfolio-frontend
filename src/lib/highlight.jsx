/** Wraps metrics like "200+", "40%" and "5 hospitals" in the accent colour. */
const METRIC = /(\d+\+|\d+%|\d+ hospitals)/g;

export function highlight(text) {
  return text.split(METRIC).map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} className="text-lime">
        {part}
      </span>
    ) : (
      part
    ),
  );
}
