export const dynamic = 'force-static';

export default function sitemap() {
    return [
        {
            url: 'https://gilank-dev.github.io/Bearlank/',
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 1.0,
        },
    ];
}
