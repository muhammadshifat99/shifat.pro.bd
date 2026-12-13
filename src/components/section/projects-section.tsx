import Reveal from "@/components/reveal";
import { ProjectCard } from "@/components/project-card";
import { DATA } from "@/data/resume";


export default function ProjectsSection() {
    return (
        <section id="projects">
            <div className="flex min-h-0 flex-col gap-y-8">
                <Reveal className="flex flex-col gap-y-4 items-center justify-center">
                    <div className="flex items-center w-full">
                        <div
                            className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent"

                        />
                        <div className="border bg-primary z-10 rounded-xl px-4 py-1">
                            <span className="text-background text-sm font-medium">My Projects</span>
                        </div>
                        <div
                            className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent"

                        />
                    </div>
                    <div className="flex flex-col gap-y-3 items-center justify-center">
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Selected projects</h2>
                        <p className="text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed text-balance text-center">
                            Currently in focus, plus projects and experiments.
                        </p>
                    </div>
                </Reveal>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 max-w-[800px] mx-auto auto-rows-fr">
                    {/* Only first 3 shown for now (user order 2026-12-13); rest kept in DATA, restore by removing slice. */}
                    {DATA.projects.slice(0, 3).map((project, id) => (
                        <Reveal
                            key={project.title}
                            delay={(id % 2) * 80 + Math.floor(id / 2) * 40}
                            className={id === 2 ? "h-full sm:col-span-2" : "h-full"}
                        >
                            <ProjectCard
                                href={project.href}
                                key={project.title}
                                title={project.title}
                                description={project.description}
                                dates={project.dates}
                                tags={project.technologies}
                                image={project.image}
                                video={project.video}
                                links={project.links}
                            />
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}

