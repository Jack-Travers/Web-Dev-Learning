interface Project {
    id: number;
    name: string;
    slug: string;
    description: string;
    technologies: string[];
}

export const projects: Project[] = [
    {
        id: 1,
        name: "Workout Tracker",
        slug: "workout-tracker",
        description: "Workout Tracker Description",
        technologies: ["NextJS", "TypeScript"],
    },
    {
        id: 2,
        name: "Rolsa Technology",
        slug: "rolsa-technology",
        description: "Rolsa technology Description",
        technologies: ["NextJS", "JavaScript"],
    },
    {
        id: 3,
        name: "Java Banking App",
        slug: "java-banking-app",
        description: "Java Banking App Description",
        technologies: ["Java", "OOP"],
    },
];
