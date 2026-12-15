/** Replaces `{name}` placeholders: format('Hi {name}', { name: 'Ali' }). */
export function format(
  template: string,
  values: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (match, key) =>
    key in values ? String(values[key]) : match,
  );
}

/** Picks the `one` / `other` variant for a count and fills in {n}. */
export function pluralize(n: number, one: string, other: string): string {
  return format(n === 1 ? one : other, { n });
}
