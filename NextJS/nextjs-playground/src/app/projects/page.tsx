import Link from "next/link";
import { projects } from "@/data/projects";

export default function page() {
    return (
        <main className="mx-auto max-w-6xl px-6 py-12 w-full">
            <div className="text-center text-3xl md:text-4xl font-bold mb-8">
                <h1>My Projects</h1>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {projects.map((project) => (
                    <Link
                        key={project.id}
                        href={`/projects/${project.slug}`}
                        className="block rounded-xl border border-zinc-800 bg-zinc-900 p-6 transition-all duration-200 hover:translate-y-1 hover:border-zinc-600"
                    >
                        <h2 className="text-xl font-semibold">{project.name}</h2>
                        <p className="mt-2 text-sm text-zinc-400">{project.description}</p>
                    </Link>
                ))}
            </div>
        </main>
    );
}
