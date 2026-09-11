import '../styles/globals.css';
import { Footer } from '../components/footer';
import { Header } from '../components/header';

export const metadata = {
    metadataBase: new URL('https://gilank-dev.github.io/Bearlank/'),
    title: {
        template: '%s | Bearlank',
        default: 'Bearlank — Project Lab by Gilank'
    },
    description:
        'Bearlank adalah project lab Gilank (Lankdev): eksperimen web, tools, dan aplikasi kecil yang dibangun dengan Next.js. Lihat daftar project di GitHub.',
    applicationName: 'Bearlank',
    authors: [{ name: 'Gilank Putra Ramadhan' }],
    creator: 'Gilank Putra Ramadhan',
    keywords: ['Bearlank', 'Lankdev', 'Gilank', 'project lab', 'web experiments'],
    alternates: { canonical: '/' },
    robots: { index: true, follow: true },
    openGraph: {
        type: 'website',
        siteName: 'Bearlank',
        title: 'Bearlank — Project Lab by Gilank',
        description: 'Eksperimen web, tools, dan aplikasi kecil oleh Gilank (Lankdev).',
        images: ['/og-image.png']
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Bearlank — Project Lab by Gilank',
        description: 'Eksperimen web, tools, dan aplikasi kecil oleh Gilank (Lankdev).',
        images: ['/og-image.png']
    }
};

export default function RootLayout({ children }) {
    return (
        <html lang="id">
            <head>
                <link rel="icon" href="/favicon.svg" sizes="any" />
                <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            '@context': 'https://schema.org',
                            '@graph': [
                                {
                                    '@type': 'WebSite',
                                    '@id': 'https://gilank-dev.github.io/Bearlank/#website',
                                    url: 'https://gilank-dev.github.io/Bearlank/',
                                    name: 'Bearlank',
                                    inLanguage: 'id-ID'
                                },
                                {
                                    '@type': 'AboutPage',
                                    url: 'https://gilank-dev.github.io/Bearlank/',
                                    name: 'Bearlank — Project Lab by Gilank',
                                    description: 'Eksperimen web, tools, dan aplikasi kecil oleh Gilank (Lankdev).',
                                    inLanguage: 'id-ID'
                                }
                            ]
                        })
                    }}
                />
            </head>
            <body className="antialiased text-white bg-blue-900">
                <div className="flex flex-col min-h-screen px-6 bg-noise sm:px-12">
                    <div className="flex flex-col w-full max-w-5xl mx-auto grow">
                        <Header />
                        <main className="grow">{children}</main>
                        <Footer />
                    </div>
                </div>
            </body>
        </html>
    );
}
