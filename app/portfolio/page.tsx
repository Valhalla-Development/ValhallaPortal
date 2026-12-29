import type { Metadata } from "next";
import ProjectCard from "../components/project-card";
import { activeProjects, archivedProjects } from "../data/projects";

export const metadata: Metadata = {
    description:
        "Open-source automation, media tooling, and Discord-native builds from Valhalla Development.",
    title: "Portfolio",
};

export default function Portfolio() {
    return (
        <div className="relative min-h-screen text-foreground">
            <div className="mx-auto flex max-w-6xl flex-col gap-16 px-6 pt-20 lg:pt-24">
                <section>
                    <p className="text-foreground/70 text-sm uppercase tracking-[0.35em]">
                        Valhalla Development
                    </p>
                    <h1 className="mt-4 text-balance font-semibold text-4xl tracking-tight sm:text-5xl">
                        Project portfolio
                    </h1>
                    <p className="mt-6 max-w-2xl text-foreground/80 text-lg leading-relaxed">
                        Explore {activeProjects.length} active projects or jump to the{" "}
                        <a className="underline underline-offset-4" href="#archive">
                            archive
                        </a>
                        .
                    </p>
                </section>

                <section className="space-y-6">
                    <h2 className="font-semibold text-2xl tracking-tight">Active</h2>
                    <div className="grid gap-6 lg:grid-cols-2">
                        {activeProjects.map((project) => (
                            <ProjectCard key={project.title} {...project} />
                        ))}
                    </div>
                </section>

                {archivedProjects.length > 0 && (
                    <section className="scroll-mt-24 space-y-6" id="archive">
                        <h2 className="font-semibold text-2xl tracking-tight">Archive</h2>
                        <div className="grid gap-6 lg:grid-cols-2">
                            {archivedProjects.map((project) => (
                                <ProjectCard key={project.title} {...project} />
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
}
