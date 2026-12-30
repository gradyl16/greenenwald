export interface TextPart {
  text: string;
  match: boolean;
}

export const highlight = (
  text: string,
  ranges: readonly (readonly [number, number])[],
  length = Infinity,
): TextPart[] => {
  const first = ranges[0]?.[0] ?? 0;
  const start = first > 10 && length < text.length ? first : 0;
  const end = Math.min(text.length, start + length);
  const parts: TextPart[] = [];
  let position = start;

  for (const [from, to] of ranges) {
    if (from < position || from >= end) continue;
    parts.push({ text: text.slice(position, from), match: false });
    parts.push({ text: text.slice(from, to + 1), match: true });
    position = to + 1;
  }
  parts.push({ text: text.slice(position, end), match: false });
  if (start > 0) parts.unshift({ text: "…", match: false });

  return parts.filter((part) => part.text);
};
