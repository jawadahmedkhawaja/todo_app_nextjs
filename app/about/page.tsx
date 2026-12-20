import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'About | Task App',
    description: 'Learn more about our task management application.',
};

export default function AboutPage() {
    return (
        <main className="mx-auto max-w-3xl px-4 py-16">
            <h1 className="mb-4 text-3xl font-bold tracking-tight">About This App</h1>
            <p className="mb-6 text-lg text-gray-600">
                A simple, fast task manager built to help you organize your daily work,
                stay focused, and track progress without clutter.
            </p>

            <section className="mb-8 space-y-4">
                <h2 className="text-xl font-semibold">Key Features</h2>
                <ul className="list-inside list-disc space-y-2 text-gray-700">
                    <li>Create, update, and complete tasks effortlessly</li>
                    <li>Clean, distraction-free interface</li>
                    <li>Fast server-side rendering and reliable data persistence</li>
                </ul>
            </section>

            <Link
                href="/"
                className="inline-block rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            >
                Back to Tasks
            </Link>
        </main>
    );
}
