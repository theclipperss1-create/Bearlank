import Link from 'next/link';

export const metadata = {
    title: 'Halaman Tidak Ditemukan',
    description: 'Halaman ini tidak ada di Bearlank. Kembali ke beranda.',
    robots: { index: false, follow: true },
};

export default function NotFound() {
    return (
        <div className="flex flex-col items-center justify-center gap-6 py-24 text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-amber-300">
                404 — Halaman Tidak Ditemukan
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Halaman Ini Tidak Ada</h1>
            <p className="max-w-md text-blue-100 leading-relaxed">
                Rute yang kamu tuju tidak terdaftar. Semua project Bearlank bisa
                diakses dari beranda.
            </p>
            <Link href="/" className="btn btn-lg">
                Kembali ke Beranda
            </Link>
        </div>
    );
}
