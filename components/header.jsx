import Link from 'next/link';

export function Header() {
    return (
        <nav className="flex flex-wrap items-center gap-4 pt-6 pb-12 sm:pt-12 md:pb-24" aria-label="Main navigation">
            <Link href="/" className="inline-flex items-center gap-2 px-3 py-2 font-semibold tracking-tight">
                <span className="inline-block w-6 h-6 rounded-md bg-amber-400 text-black text-xs font-black flex items-center justify-center">B</span>
                Bearlank
            </Link>
            <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-blue-100">
                <li>
                    <Link href="/#projects" className="inline-flex px-1.5 py-1 sm:px-3 sm:py-2 hover:text-white transition-colors">
                        Projects
                    </Link>
                </li>
                <li>
                    <Link href="https://github.com/gilank-dev" className="inline-flex px-1.5 py-1 sm:px-3 sm:py-2 hover:text-white transition-colors">
                        GitHub
                    </Link>
                </li>
                <li>
                    <Link href="https://lankdev.my.id" className="inline-flex px-1.5 py-1 sm:px-3 sm:py-2 hover:text-white transition-colors">
                        About
                    </Link>
                </li>
            </ul>
        </nav>
    );
}
