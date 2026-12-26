import type { ParsedFeed, RawRssItem } from '@/services/rss/types';

function decodeEntities(input: string): string {
  return input
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&#(\d+);/g, (_match, dec: string) => String.fromCharCode(Number(dec)))
    .replace(/&#x([0-9a-f]+);/gi, (_match, hex: string) =>
      String.fromCharCode(parseInt(hex, 16)),
    )
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&apos;|&#039;|&#39;/gi, "'");
}

export function cleanWordPressResidues(text: string): string {
  return text
    .replace(/\bThe post\b[\s\S]*?\bappeared first on\b[^.]*\.?/gi, ' ')
    .replace(/\bL[’']article\b[\s\S]*?\best apparu en premier sur\b[^.]*\.?/gi, ' ')
    .replace(/\bContinue reading\b[\s\S]*$/gi, ' ')
    .replace(/\[(?:&hellip;|…|\.{3})\]/g, ' ')
    .replace(/\s+([.,;:!?])/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

export function stripHtmlToExcerpt(raw: string, maxLength = 260): string {
  const withoutCdata = raw.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1');
  const withoutTags = withoutCdata
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ');
  const decoded = cleanWordPressResidues(decodeEntities(withoutTags));

  if (decoded.length <= maxLength) {
    return decoded;
  }
  const truncated = decoded.slice(0, maxLength);
  const lastSpace = truncated.lastIndexOf(' ');
  return `${(lastSpace > 80 ? truncated.slice(0, lastSpace) : truncated).trim()}…`;
}

function extractTagContent(block: string, tagName: string): string | undefined {
  const pattern = new RegExp(`<${tagName}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tagName}>`, 'i');
  const match = block.match(pattern);
  if (!match || match[1] === undefined) {
    return undefined;
  }
  return decodeEntities(match[1]).trim();
}

function extractAllTags(block: string, tagName: string): string[] {
  const pattern = new RegExp(`<${tagName}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tagName}>`, 'gi');
  const values: string[] = [];
  let match: RegExpExecArray | null = pattern.exec(block);
  while (match !== null) {
    const val = match[1] ? decodeEntities(match[1]).trim() : '';
    if (val) values.push(val);
    match = pattern.exec(block);
  }
  return values;
}

function extractAtomLink(block: string): string | undefined {
  const alternate = block.match(/<link[^>]*rel=["']alternate["'][^>]*href=["']([^"']+)["'][^>]*>/i);
  if (alternate?.[1]) return alternate[1].trim();
  const anyHref = block.match(/<link[^>]*href=["']([^"']+)["'][^>]*>/i);
  return anyHref?.[1]?.trim();
}

function extractImageUrl(block: string): string | undefined {
  const media = block.match(/<media:content[^>]*url=["']([^"']+)["'][^>]*>/i);
  if (media?.[1]) return media[1].trim();
  const enclosure = block.match(/<enclosure[^>]*type=["']image\/[^"']*["'][^>]*url=["']([^"']+)["'][^>]*>/i);
  if (enclosure?.[1]) return enclosure[1].trim();
  return undefined;
}

export function parseRssXml(xml: string): ParsedFeed {
  const trimmed = xml.trim();
  if (!trimmed || (!/<rss[\s>]/i.test(trimmed) && !/<feed[\s>]/i.test(trimmed))) {
    throw new Error('Invalid RSS/Atom XML payload');
  }

  const isAtom = /<feed[\s>]/i.test(trimmed) && !/<rss[\s>]/i.test(trimmed);
  const blockTag = isAtom ? 'entry' : 'item';
  const blockRegex = new RegExp(`<${blockTag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${blockTag}>`, 'gi');

  const items: RawRssItem[] = [];
  let match: RegExpExecArray | null = blockRegex.exec(trimmed);

  while (match !== null) {
    const block = match[1] ?? '';
    const title = extractTagContent(block, 'title');
    const link = isAtom ? extractAtomLink(block) : extractTagContent(block, 'link');
    const rawDesc =
      extractTagContent(block, 'description') ??
      extractTagContent(block, 'summary') ??
      extractTagContent(block, 'content:encoded') ??
      '';

    if (title && link) {
      const author =
        extractTagContent(block, 'dc:creator') ??
        extractTagContent(block, 'author') ??
        undefined;
      const publishedAt =
        extractTagContent(block, 'pubDate') ??
        extractTagContent(block, 'published') ??
        extractTagContent(block, 'updated') ??
        undefined;

      items.push({
        guid: extractTagContent(block, 'guid') ?? extractTagContent(block, 'id') ?? link,
        title: stripHtmlToExcerpt(title, 180),
        link: link.trim(),
        description: stripHtmlToExcerpt(rawDesc, 260),
        author: author ? stripHtmlToExcerpt(author, 80) : undefined,
        publishedAt,
        categories: extractAllTags(block, 'category'),
        imageUrl: extractImageUrl(block),
      });
    }

    match = blockRegex.exec(trimmed);
  }

  const feedTitle = extractTagContent(trimmed, 'title') ?? 'Untitled Feed';
  const feedLink = isAtom ? extractAtomLink(trimmed) : extractTagContent(trimmed, 'link');

  return {
    title: stripHtmlToExcerpt(feedTitle, 120),
    link: feedLink,
    items,
  };
}
