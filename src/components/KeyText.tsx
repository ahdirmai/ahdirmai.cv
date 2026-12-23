// Keep the author's choice of emphasis next to the copy. Render only text and
// semantic marks, so a phrase can wrap and be selected like any other text.
export function KeyText({ children }: { children: string }) {
  return children.split('==').map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part));
}

export function plainText(copy: string) {
  return copy.replaceAll('==', '');
}
