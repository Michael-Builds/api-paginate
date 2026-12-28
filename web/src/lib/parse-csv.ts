/** Split CSV text into rows. Quoted values may contain commas, line breaks and "" for a quote. */
function splitRows(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let value = '';
  let quoted = false;
  let wasQuoted = false;

  const endValue = () => {
    row.push(wasQuoted ? value : value.trim());
    value = '';
    wasQuoted = false;
  };
  const endRow = () => {
    const blank = row.length === 0 && !wasQuoted && value.trim() === '';
    endValue();
    if (!blank) rows.push(row);
    row = [];
  };

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch !== '"') value += ch;
      else if (text[i + 1] === '"') {
        value += '"';
        i++;
      } else quoted = false;
    } else if (ch === '"' && !wasQuoted && value.trim() === '') {
      value = '';
      quoted = true;
      wasQuoted = true;
    } else if (ch === ',') endValue();
    else if (ch === '\n') endRow();
    else if (!wasQuoted || ch.trim() !== '') value += ch;
  }
  endRow();
  return rows;
}

export function parseCSV(text: string): Record<string, string>[] {
  const [headers, ...rows] = splitRows(text.trim());
  if (!headers) return [];
  return rows.map((values) => {
    const row: Record<string, string> = {};
    headers.forEach((h, i) => (row[h] = values[i] ?? ''));
    return row;
  });
}
