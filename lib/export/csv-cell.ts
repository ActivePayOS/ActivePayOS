/** Shared RFC 4180 escaping and spreadsheet formula protection. */
export function csvCell(value: string | number): string {
  let text = String(value);
  if (/^[=+\-@\t\r\n]/.test(text) && !/^[-+]?(?:\d+\.?\d*|\.\d+)$/.test(text)) {
    text = `'${text}`;
  }
  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}
