import Link from 'next/link';

export default function NotFound() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center p-4 text-center">
            <h1 className="text-4xl font-bold mb-2">404 - Page Not Found</h1>
            <p className="text-gray-600 mb-6">
                Sorry, the page you are looking for does not exist.
            </p>
            <Link
                href="/"
                className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            >
                Return Home
            </Link>
        </div>
    );
}
