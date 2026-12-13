// Wrap on the same six-pixel grid as the dialogue font. Keep the last
// word of a punchline from spilling onto a line by itself.
export function wrap(text: string, columns: number) {
  const rows: string[] = [];
  while (text.length > columns) {
    const space = text.lastIndexOf(' ', columns);
    const cut = space > 0 ? space : columns;
    rows.push(text.slice(0, cut));
    text = text.slice(cut).trimStart();
  }
  rows.push(text);
  for (let i = rows.length - 1; i > 0; i--) {
    let prev = rows[i - 1]!,
      last = rows[i]!;
    while (prev.length > last.length) {
      const split = prev.lastIndexOf(' ');
      if (split <= last.length) break;
      last = prev.slice(split + 1) + ' ' + last;
      prev = prev.slice(0, split);
    }
    rows[i - 1] = prev;
    rows[i] = last;
  }
  return rows;
}
