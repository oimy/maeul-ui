import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { Plugin } from 'vite';
import { PAGE_METAS, SITE_NAME, SITE_URL, type PageMeta } from '../src/page-metas.ts';

const PREVIEW_DIRECTORY = resolve(import.meta.dirname, '../src/assets/previews');
const TITLE_PATTERN = /<title>[^<]*<\/title>/;

const pageMetas: PageMeta[] = Object.values(PAGE_METAS);

const escapeHtml = (text: string) =>
    text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

const getPageUrl = ({ path }: PageMeta) => `${SITE_URL}${path}`;
const getPreviewPath = ({ previewFileName }: PageMeta) => `previews/${previewFileName}`;

function createHeadTags(page: PageMeta) {
    const title = escapeHtml(page.title);
    const description = escapeHtml(page.description);
    const tags = [
        `<title>${title}</title>`,
        `<meta name="description" content="${description}" />`,
        `<link rel="canonical" href="${getPageUrl(page)}" />`,
        `<meta property="og:type" content="website" />`,
        `<meta property="og:site_name" content="${SITE_NAME}" />`,
        `<meta property="og:locale" content="ko_KR" />`,
        `<meta property="og:title" content="${title}" />`,
        `<meta property="og:description" content="${description}" />`,
        `<meta property="og:url" content="${getPageUrl(page)}" />`,
        `<meta property="og:image" content="${SITE_URL}/${getPreviewPath(page)}" />`,
        `<meta property="og:image:width" content="1280" />`,
        `<meta property="og:image:height" content="800" />`,
        `<meta name="twitter:card" content="summary_large_image" />`,
    ];

    if (page.isHiddenFromSearch) tags.push('<meta name="robots" content="noindex" />');
    if (page.path === '/') {
        // 구글이 검색 결과에 표시할 사이트 이름을 알려 줍니다.
        const website = { '@context': 'https://schema.org', '@type': 'WebSite', name: SITE_NAME, url: `${SITE_URL}/` };
        tags.push(`<script type="application/ld+json">${JSON.stringify(website)}</script>`);
    }
    return tags.join('\n        ');
}

function createSitemap() {
    const urls = pageMetas
        .filter(({ isHiddenFromSearch }) => !isHiddenFromSearch)
        .map((page) => `    <url><loc>${getPageUrl(page)}</loc></url>`);
    return [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...urls,
        '</urlset>',
        '',
    ].join('\n');
}

// 메신저의 링크 미리보기는 JS를 실행하지 않고, 검색 로봇도 HTML을 먼저 읽습니다.
// 그래서 주소마다 제목과 설명이 다른 HTML을 만들어 둡니다. nginx.conf가 /fabric 요청에 fabric.html을 보냅니다.
export default function searchPages(): Plugin {
    return {
        name: 'search-pages',
        apply: 'build',
        enforce: 'post',
        generateBundle(_options, bundle) {
            const indexHtml = bundle['index.html'];
            if (indexHtml?.type !== 'asset') this.error('index.html을 찾지 못해 페이지별 HTML을 만들 수 없습니다.');

            const template = indexHtml.source.toString();
            if (!TITLE_PATTERN.test(template)) this.error('index.html에 <title>이 없습니다.');

            for (const page of pageMetas) {
                const html = template.replace(TITLE_PATTERN, () => createHeadTags(page));
                if (page.path === '/') indexHtml.source = html;
                else this.emitFile({ type: 'asset', fileName: `${page.path.slice(1)}.html`, source: html });
            }

            for (const previewFileName of new Set(pageMetas.map((page) => page.previewFileName))) {
                this.emitFile({
                    type: 'asset',
                    fileName: `previews/${previewFileName}`,
                    source: readFileSync(resolve(PREVIEW_DIRECTORY, previewFileName)),
                });
            }

            this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: createSitemap() });
        },
    };
}
