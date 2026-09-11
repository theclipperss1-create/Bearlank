export default function robots() {
    return {
        rules: [{ userAgent: '*', allow: '/' }],
        sitemap: 'https://bearlank.netlify.app/sitemap.xml',
    };
}
