import Link from "next/link";

export default function Home() {
    return (
        <main className="mx-auto w-full max-w-6xl px-6 py-8 md:py-16">
            <section className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12">
                <div>
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
                        Hi, I&apos;m Jack.
                    </h1>
                    <p className="mt-4 leading-relaxed text-zinc-400">
                        Computer Science student and software developer.
                    </p>
                    <Link
                        className="mt-4 bg-white text-black px-4 py-3 rounded-xl font-bold transition-all hover:-translate-y-1 hover:bg-gray-50 hover:shadow-lg active:translate-y-0 inline-block hover:scale-105 active:scale-95"
                        href="/projects"
                    >
                        View Projects
                    </Link>
                </div>

                <div className="aspect-square rounded-2xl bg-zinc-800">
                    {/* Image placeholder */}
                </div>
            </section>
        </main>
    );
}
