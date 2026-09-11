import Link from 'next/link';

const projects = [
    {
        name: 'Apex — HR & Operations Platform',
        href: 'https://apex.lankdev.my.id',
        description: 'Platform HRIS untuk bisnis berbasis shift: absensi selfie terverifikasi, payroll otomatis, dan inventaris dalam satu aplikasi.',
        tag: 'SaaS'
    },
    {
        name: 'Repeat — Habit & Reminder App',
        href: 'https://repeat-lank.web.app',
        description: 'Aplikasi reminder minimalis dengan streak tracking, fokus mode, dan notifikasi pintar. Privacy-first.',
        tag: 'Web App'
    },
    {
        name: 'Gilank Portfolio',
        href: 'https://lankdev.my.id',
        description: 'Personal portfolio: proyek, keahlian, dan kontak M Gilank Putra Ramadhan (Lankdev).',
        tag: 'Portfolio'
    }
];

export default function Page() {
    return (
        <div className="flex flex-col gap-12 sm:gap-16">
            <section>
                <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-amber-300">Bearlank · Project Lab</p>
                <h1 className="mb-4 text-4xl sm:text-5xl font-bold tracking-tight">
                    Web experiments &amp; tools by Gilank
                </h1>
                <p className="mb-6 text-lg text-blue-100">
                    Bearlank adalah lab project Gilank (Lankdev) — tempat membangun,
                    menguji, dan merilis aplikasi web ringan dan cepat. Semua kode
                    open source di GitHub.
                </p>
                <div className="flex flex-wrap gap-3">
                    <Link href="https://github.com/gilank-dev" className="btn btn-lg sm:min-w-48">
                        GitHub — gilank-dev
                    </Link>
                    <Link href="#projects" className="btn btn-lg sm:min-w-48">
                        Lihat Project
                    </Link>
                </div>
            </section>

            <section id="projects" aria-label="Projects">
                <h2 className="mb-6 text-2xl font-bold tracking-tight">Project &amp; Products</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                    {projects.map((project) => (
                        <article
                            key={project.name}
                            className="rounded-lg border border-blue-400/30 bg-blue-950/40 p-5 transition-colors hover:border-amber-300/50"
                        >
                            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-amber-300">{project.tag}</p>
                            <h3 className="mb-2 text-lg font-semibold">
                                <Link href={project.href} className="hover:text-amber-200">
                                    {project.name}
                                </Link>
                            </h3>
                            <p className="text-sm leading-relaxed text-blue-100">{project.description}</p>
                        </article>
                    ))}
                </div>
            </section>

            <section aria-label="About">
                <h2 className="mb-4 text-2xl font-bold tracking-tight">Tentang</h2>
                <p className="text-blue-100 leading-relaxed max-w-2xl">
                    Semua project Bearlank dibangun dengan standar production: SEO lengkap,
                    aksesibilitas, performa tinggi, dan tanpa placeholder. Dikelola oleh
                    M Gilank Putra Ramadhan — full stack developer dari South Tangerang, Indonesia.
                </p>
            </section>
        </div>
    );
}
