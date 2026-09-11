export const dynamic = 'force-static';

export default function robots() {
    return {
        rules: [{ userAgent: '*', allow: '/' }],
        sitemap: 'https://gilank-dev.github.io/Bearlank/sitemap.xml',
    };
}
