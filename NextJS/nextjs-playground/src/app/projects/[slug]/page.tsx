import { projects } from "@/data/projects";
import { notFound } from "next/navigation";

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const projectData = projects.find((project) => slug === project.slug);

    if (!projectData) {
        notFound();
    }

    return (
        <main>
            <h1>Project Name: {projectData.name}</h1>
            <p>Project Description: {projectData.description}</p>
            <ul>
                {projectData.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                ))}
            </ul>
        </main>
    );
}
