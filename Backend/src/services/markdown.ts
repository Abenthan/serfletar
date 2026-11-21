const FENCED_CODE = /```[\s\S]*?```/g;
const INLINE_CODE = /`[^`\n]*`/g;
const HTML_COMMENT = /<!--[\s\S]*?-->/g;
const HTML_TAG = /<\/?[a-z][^>]*>/gi;

export function stripRawHtml(markdown: string): string {
  const fenced: string[] = [];
  const inline: string[] = [];

  const withoutFences = markdown.replace(FENCED_CODE, (match) => {
    fenced.push(match);
    return `\u0000F${fenced.length - 1}\u0000`;
  });

  const withoutInline = withoutFences.replace(INLINE_CODE, (match) => {
    inline.push(match);
    return `\u0000I${inline.length - 1}\u0000`;
  });

  const cleaned = withoutInline.replace(HTML_COMMENT, '').replace(HTML_TAG, '');

  return cleaned
    .replace(/\u0000I(\d+)\u0000/g, (_match, index) => inline[Number(index)])
    .replace(/\u0000F(\d+)\u0000/g, (_match, index) => fenced[Number(index)]);
}
