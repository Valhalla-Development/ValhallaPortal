import Link from "next/link";

export interface ProjectCardProps {
    description: string;
    featured?: "signal" | "orbit" | "shield";
    link?: { href: string; label: string };
    npm?: {
        href: string;
    };
    repo: {
        href: string;
    };
    statusTag?: { text: string; variant: "archived" };
    subtitle: string;
    tech: string[];
    title: string;
}

const ArrowIcon = () => (
    <svg
        aria-hidden="true"
        className="h-4 w-4 transition duration-300 group-hover/cta:translate-x-0.5"
        fill="none"
        viewBox="0 0 16 16"
        xmlns="http://www.w3.org/2000/svg"
    >
        <path
            d="M3 8h10M8.5 3.5 13 8l-4.5 4.5"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.6"
        />
    </svg>
);

const marks = {
    orbit: {
        color: "from-rose-500/20 via-orange-400/5",
        graphic: (
            <>
                <circle cx="12" cy="12" r="3" />
                <ellipse cx="12" cy="12" rx="11" ry="5" transform="rotate(-35 12 12)" />
                <circle cx="18" cy="5" fill="currentColor" r="1.6" />
            </>
        ),
    },
    shield: {
        color: "from-cyan-500/20 via-teal-400/5",
        graphic: (
            <path d="M12 2 3.5 5v6c0 5 4 9 8.5 11 4.5-2 8.5-6 8.5-11V5L12 2Zm1 5-4 5h6l-4 5" />
        ),
    },
    signal: {
        color: "from-violet-500/25 via-indigo-400/5",
        graphic: (
            <>
                <path d="M5 5a10 10 0 0 0 0 14M8 8a6 6 0 0 0 0 8m11 3a10 10 0 0 0 0-14m-3 3a6 6 0 0 1 0 8" />
                <path d="M11 10v4l3-2z" fill="currentColor" />
            </>
        ),
    },
};

const primaryCta =
    "inline-flex items-center justify-center gap-2 rounded-full border border-foreground/20 bg-foreground px-3 py-2.5 font-semibold text-background text-sm transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-foreground/40 focus-visible:outline-offset-4";

const secondaryCta =
    "inline-flex items-center justify-center gap-2 rounded-full border border-foreground/20 bg-background px-3 py-2.5 font-semibold text-foreground text-sm transition hover:bg-foreground/5 focus-visible:outline-2 focus-visible:outline-foreground/40 focus-visible:outline-offset-4";

export default function ProjectCard({
    title,
    featured,
    subtitle,
    description,
    tech,
    repo,
    npm,
    link,
    statusTag,
}: ProjectCardProps) {
    const mark = featured ? marks[featured] : null;
    return (
        <article className="relative flex min-w-0 flex-col gap-5 overflow-hidden rounded-3xl border border-foreground/10 bg-background/80 p-5 shadow-[0_12px_48px_rgba(0,0,0,0.08)] sm:p-6">
            <div
                aria-hidden
                className={`pointer-events-none absolute inset-0 bg-linear-to-br ${mark?.color ?? "from-foreground/5"} to-transparent`}
            />
            <div className="relative flex flex-wrap items-center gap-2 text-foreground/80 text-xs uppercase tracking-[0.2em]">
                {mark && (
                    <svg
                        aria-hidden
                        className="size-8 text-foreground"
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.6"
                        viewBox="0 0 24 24"
                    >
                        {mark.graphic}
                    </svg>
                )}
                <span>{subtitle}</span>
                {statusTag && (
                    <span className="rounded-full border border-foreground/15 px-2.5 py-1 text-[0.65rem]">
                        {statusTag.text}
                    </span>
                )}
            </div>
            <div className="relative space-y-3">
                <h3 className="wrap-anywhere text-balance font-semibold text-2xl leading-tight tracking-tight sm:text-[1.7rem]">
                    {title}
                </h3>
                <p className="text-foreground/80 leading-relaxed">{description}</p>
            </div>
            <div className="relative mt-auto flex flex-col gap-5">
                <ul className="flex flex-wrap gap-2 text-foreground/80">
                    {tech.map((item) => (
                        <li
                            className="rounded-full border border-foreground/15 bg-foreground/[0.04] px-2 py-1 text-xs"
                            key={item}
                        >
                            {item}
                        </li>
                    ))}
                </ul>
                <div className="flex flex-wrap items-center gap-2">
                    {link && (
                        <Link
                            aria-label={`${link.label} for ${title}`}
                            className={`group/cta ${primaryCta}`}
                            href={link.href}
                            {...(link.href.startsWith("https:")
                                ? { rel: "noreferrer", target: "_blank" }
                                : {})}
                        >
                            {link.label}
                            <ArrowIcon />
                        </Link>
                    )}
                    <a
                        aria-label={`${title} on GitHub`}
                        className={`group/cta ${link ? secondaryCta : primaryCta}`}
                        href={repo.href}
                        rel="noreferrer"
                        target="_blank"
                    >
                        GitHub
                        <ArrowIcon />
                    </a>
                    {npm && (
                        <a
                            className={secondaryCta}
                            href={npm.href}
                            rel="noreferrer"
                            target="_blank"
                        >
                            View on npm
                            <ArrowIcon />
                        </a>
                    )}
                </div>
            </div>
        </article>
    );
}
