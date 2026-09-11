import Link from 'next/link';

export function Footer() {
    return (
        <footer className="pt-16 pb-12 sm:pt-24 sm:pb-16 text-sm text-blue-100">
            <p>
                <Link href="https://github.com/gilank-dev" className="decoration-dashed text-primary underline-offset-8">
                    Bearlank — project lab by Gilank (Lankdev)
                </Link>
            </p>
        </footer>
    );
}
