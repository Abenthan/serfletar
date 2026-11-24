import { Marked } from 'marked';
import DOMPurify from 'dompurify';

const MEDIA_SRC = /^\/media\/[0-9a-f-]{36}\.(webp|png|jpg)$/;

let hookRegistered = false;

function registerMediaHook(): void {
  if (hookRegistered) return;
  hookRegistered = true;
  DOMPurify.addHook('uponSanitizeAttribute', (node, data) => {
    if (node.nodeName.toLowerCase() !== 'img') return;
    if (data.attrName === 'srcset') {
      data.keepAttr = false;
      return;
    }
    if (data.attrName === 'src' && !MEDIA_SRC.test(String(data.attrValue ?? ''))) {
      data.keepAttr = false;
    }
  });
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

const markdown = new Marked({ gfm: true });

markdown.use({
  renderer: {
    image({ href, title, text }) {
      const src = escapeHtml(href ?? '');
      const alt = escapeHtml(text ?? '');
      const caption = title ? `<figcaption>${escapeHtml(title)}</figcaption>` : '';
      return `<figure class="post-figure"><img src="${src}" alt="${alt}" loading="lazy" decoding="async" />${caption}</figure>`;
    },
  },
});

export function stripFrontmatter(markdownText: string): string {
  return markdownText.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '');
}

export function renderMarkdown(markdownText: string): string {
  registerMediaHook();
  const html = String(markdown.parse(stripFrontmatter(markdownText), { async: false }));
  const unwrapped = html.replace(/<p>\s*(<figure[\s\S]*?<\/figure>)\s*<\/p>/g, '$1');
  return DOMPurify.sanitize(unwrapped, {
    ADD_TAGS: ['figure', 'figcaption'],
    ADD_ATTR: ['loading', 'decoding'],
  });
}
