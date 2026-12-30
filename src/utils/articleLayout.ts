import layouts from '../data/articleLayouts.json';

type Layout = {
    cover: 'first' | 'last' | 'left' | 'right';
    position: 'left' | 'right' | 'wide';
    summary: 'first' | 'intro';
    quote: 'inset' | 'wide';
    table: 'inline' | 'wide';
    related: 'before' | 'after';
};

export function articleLayout(slug: string): Layout | undefined {
    return (layouts as Record<string, Layout>)[slug];
}

/** Work on the site's rendered blocks. Leave embedded pictures, linked images and the author's prose alone. */
export function arrangeArticle(html: string, image: string, layout?: Layout): string {
    if (!layout) return html;
    const support = image.replace(/(\.[^./]+)$/, '-2$1');
    const text = html.replace(/<p>\s*(<img\b[^>]*>)\s*<\/p>/g, (original, img: string) => {
        if (!img.includes('src="' + support + '"')) return original;
        return '<figure data-support="' + layout.position + '">' +
            img.replace('<img ', '<img loading="lazy" decoding="async" ') + '</figure>';
    });
    const summary = /(?:<h[23]\b[^>]*>\s*(?:In het kort|Samenvatting|Kort samengevat)\s*<\/h[23]>|<p><strong>In het kort:?<\/strong>:?<\/p>)\s*(?:<p>(?:(?!<\/p>)[^])*<\/p>\s*)?<ul>[^]*?<\/ul>/i;
    const match = summary.exec(text);
    if (!match || /<h2\b/i.test(text.slice(0, match.index))) return text;
    const panel = '<section data-summary>' + match[0] + '</section>';
    const before = text.slice(0, match.index);
    const after = text.slice(match.index + match[0].length);
    if (layout.summary === 'first') return panel + before + after;
    const intro = after.match(/^\s*<p>[^]*?<\/p>/);
    if (!before.trim() && intro && !intro[0].includes('<img')) {
        return intro[0] + panel + after.slice(intro[0].length);
    }
    return before + panel + after;
}
