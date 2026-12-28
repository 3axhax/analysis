import { JSDOM } from 'jsdom';

// Convert only the allowlisted, already-public prerender. Never read result HTML
// or call the network. The same source text feeds both HTML and Markdown.
export function publicMarkdown(html, canonical) {
  const { window } = new JSDOM(html);
  try {
    return renderMarkdown(window.document, canonical);
  } finally {
    window.close();
  }
}

function renderMarkdown(document, canonical) {
  document.querySelectorAll('script,style,nav,footer,form,button,input,select,textarea,[role="dialog"],[role="tooltip"],[data-nosnippet],svg').forEach(el => el.remove());
  // Article headers contain the H1 and lead; only remove the global site header.
  document.querySelectorAll('header').forEach(el => { if (!el.closest('main,article')) el.remove(); });
  const main = document.querySelector('main') ?? document.querySelector('#root') ?? document.body;
  main.querySelectorAll('[data-markdown-ignore]').forEach(node => node.remove());
  const inline = node => {
    if (node.nodeType === 3) return node.textContent.replace(/\s+/g, ' ');
    if (node.nodeType !== 1) return '';
    const tag = node.tagName.toLowerCase();
    const content = [...node.childNodes].map(inline).join('');
    if (tag === 'a') {
      const href = node.getAttribute('href');
      if (!href) return content;
      try {
        const url = new URL(href, canonical);
        if (!['https:', 'http:', 'mailto:'].includes(url.protocol)) return content;
        return `[${content.trim()}](${url.href.replace(/\(/g, '%28').replace(/\)/g, '%29')})`;
      } catch { return content; }
    }
    if (['strong', 'b'].includes(tag)) return `**${content}**`;
    if (['em', 'i'].includes(tag)) return `*${content}*`;
    if (['p', 'div', 'section', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6'].includes(tag)) return `${content.trim()} `;
    if (tag === 'br') return '\n';
    if (tag === 'code') return `\`${content}\``;
    return content;
  };
  const blocks = node => {
    if (node.nodeType === 3) return node.textContent.trim() ? inline(node) : '';
    if (node.nodeType !== 1) return '';
    const tag = node.tagName.toLowerCase();
    if (/^h[1-6]$/.test(tag)) return `\n\n${'#'.repeat(Number(tag[1]))} ${inline(node).trim()}\n\n`;
    if (tag === 'p') return `\n\n${inline(node).trim()}\n\n`;
    if (tag === 'ul' || tag === 'ol') return '\n\n' + [...node.children].map((li, i) => `${tag === 'ol' ? `${i + 1}.` : '-'} ${[...li.childNodes].map(child => child.nodeType === 1 && ['UL', 'OL'].includes(child.tagName) ? blocks(child).trim().replace(/^/gm, '  ') : inline(child)).join('').trim()}`).join('\n') + '\n\n';
    if (tag === 'figcaption') return '\n\n' + inline(node).trim() + '\n\n';
    if (tag === 'summary') return '\n\n**' + inline(node).trim() + '**\n\n';
    if (tag === 'table') {
      // Responsive tables repeat column names on small screens.
      node.querySelectorAll('th span[aria-hidden="true"].md\\:hidden, td span[aria-hidden="true"].md\\:hidden').forEach(label => label.remove());
      const caption = node.caption ? inline(node.caption).trim() + '\n\n' : '';
      const rows = [...node.querySelectorAll('tr')].map(tr => [...tr.children].map(td => inline(td).trim().replace(/\|/g, '\\|').replace(/\n/g, ' ')));
      if (!rows.length) return '';
      const size = Math.max(...rows.map(r => r.length));
      const row = cells => '| ' + Array.from({ length: size }, (_, i) => cells[i] ?? '').join(' | ') + ' |';
      return '\n\n' + caption + [row(rows[0]), row(Array(size).fill('---')), ...rows.slice(1).map(row)].join('\n') + '\n\n';
    }
    if (tag === 'a' || tag === 'span' || tag === 'strong' || tag === 'em') return inline(node);
    return [...node.childNodes].map(blocks).join('');
  };
  return `Source: ${canonical}\n\n${blocks(main).replace(/\n[ \t]+/g, '\n').replace(/\n{3,}/g, '\n\n').trim()}\n`;
}
