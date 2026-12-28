import Link from "next/link";
import ProjectCard from "./components/project-card";
import { activeProjects, featuredProjects } from "./data/projects";

const stats = [
    { label: "Active projects", value: activeProjects.length },
    { label: "Team members", value: 4 },
    { label: "Primary stack", value: "TS + Rust" },
];

export default function Home() {
    return (
        <div className="text-foreground">
            <div className="mx-auto flex max-w-6xl flex-col gap-9 px-5 pt-24 sm:px-6 lg:gap-16 lg:pt-32">
                <section className="grid items-center gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
                    <div>
                        <p className="text-foreground/75 text-xs uppercase tracking-[0.32em]">
                            Valhalla Development
                        </p>
                        <h1 className="mt-4 text-balance font-semibold text-4xl tracking-tight sm:text-5xl sm:leading-[1.08] lg:text-[clamp(2.8rem,4.6vw,3.4rem)]">
                            Open-source tools for media and Discord.
                        </h1>
                        <p className="mt-6 max-w-2xl text-foreground/80 text-lg leading-relaxed">
                            Share what you’re watching, plan your next movie night or manage your
                            Discord server.
                        </p>
                        <div className="mt-8 flex flex-wrap items-center gap-3">
                            <Link
                                className="inline-flex items-center justify-center rounded-full border border-foreground/20 bg-foreground px-4 py-3 font-semibold text-background text-sm transition hover:opacity-90 sm:px-6"
                                href="/portfolio"
                            >
                                View portfolio
                            </Link>
                            <Link
                                className="inline-flex items-center justify-center rounded-full border border-foreground/20 bg-background px-4 py-3 font-semibold text-foreground text-sm transition hover:bg-foreground/5 sm:px-6"
                                href="/about"
                            >
                                About Valhalla
                            </Link>
                        </div>
                    </div>

                    <div className="overflow-hidden rounded-3xl border border-foreground/10 bg-background/60 shadow-[0_24px_72px_rgba(0,0,0,0.1)]">
                        <svg
                            aria-hidden
                            className="block max-h-52 w-full lg:max-h-none"
                            fill="none"
                            preserveAspectRatio="xMidYMid slice"
                            viewBox="0 0 480 205"
                        >
                            <defs>
                                <linearGradient id="dusk" x2="0" y2="1">
                                    <stop stopColor="#151831" />
                                    <stop offset=".58" stopColor="#744568" />
                                    <stop offset="1" stopColor="#fc976c" />
                                </linearGradient>
                                <linearGradient id="sun" x2="0" y2="1">
                                    <stop stopColor="#ffecbc" />
                                    <stop offset="1" stopColor="#ff837a" />
                                </linearGradient>
                            </defs>
                            <path d="M0 0h480v205H0z" fill="url(#dusk)" />
                            <circle cx="314" cy="119" fill="url(#sun)" r="57" />
                            <g stroke="#ffdfcc" strokeOpacity=".25">
                                <circle cx="314" cy="119" r="69" />
                                <circle cx="314" cy="119" r="82" />
                                <path d="m38 49 42 16 26-27 34 14 52-28" />
                            </g>
                            <path
                                d="M38 49h.1M80 65h.1M106 38h.1M140 52h.1M192 24h.1M394 32h.1M440 65h.1M208 70h.1M165 85h.1M64 101h.1M241 44h.1"
                                stroke="white"
                                strokeLinecap="round"
                                strokeWidth="2.5"
                            />
                            <path
                                d="M0 125 57 87l74 58 37-21 43 34 54-34 36 21 55-39 24 16 55-46 45 45v84H0Z"
                                fill="#553454"
                            />
                            <path
                                d="m0 149 102-77 26 21 16-10 53 43 59-27 81 65 72-57 71 32v66H0Z"
                                fill="#322542"
                            />
                            <path
                                d="m102 72 26 21 16-10 53 43-44-20-9-12-10 14-26-16-9 18-36 17zM256 99l81 65-55-25-12-14-16 5-27-17Z"
                                fill="#c27a89"
                            />
                            <path
                                d="m0 112 64 41 44-18 76 39 46-26 72 28 70-32 36 7 72-53v107H0Z"
                                fill="#1e1932"
                            />
                            <path
                                d="m0 154 87 18 67 17 79-19 68 19 85-20 30 5 64-30v61H0Z"
                                fill="#101020"
                            />
                        </svg>
                        <dl className="grid grid-cols-[1fr_1fr_1.25fr] divide-x divide-foreground/15 py-5 text-center">
                            {stats.map((item) => (
                                <div
                                    className="flex flex-col-reverse justify-end gap-1 px-1"
                                    key={item.label}
                                >
                                    <dt className="text-foreground/70 text-xs">{item.label}</dt>
                                    <dd className="font-semibold text-lg tracking-tight sm:text-2xl">
                                        {item.value}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </section>

                <section className="space-y-6 pb-4">
                    <div className="flex flex-wrap items-end justify-between gap-4">
                        <h2 className="font-semibold text-2xl tracking-tight sm:text-3xl">
                            Featured projects
                        </h2>
                        <Link
                            className="font-semibold text-foreground text-sm underline-offset-4 transition hover:text-foreground/70 hover:underline"
                            href="/portfolio"
                        >
                            All projects →
                        </Link>
                    </div>
                    <div className="grid gap-5 lg:grid-cols-3">
                        {featuredProjects.map((project) => (
                            <ProjectCard key={project.title} {...project} />
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
}
