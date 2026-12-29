import type { ProjectCardProps } from "../components/project-card";

const projects: ProjectCardProps[] = [
    {
        description:
            "Show friends what’s playing on Plex, Jellyfin or Trakt with artwork and live progress on Discord.",
        featured: "signal",
        link: { href: "https://reelsignal.valhalladev.org/", label: "Download" },
        repo: { href: "https://github.com/Valhalla-Development/ReelSignal" },
        subtitle: "Desktop app",
        tech: ["Rust", "Tauri", "Discord RPC"],
        title: "ReelSignal",
    },
    {
        description:
            "Browse Marvel films and shows in story or release order on a 3D timeline. Mark what you’ve watched.",
        featured: "orbit",
        link: { href: "https://mcu.valhalladev.org/", label: "Explore timeline" },
        repo: { href: "https://github.com/Valhalla-Development/MCUChronoverse" },
        subtitle: "Watch guide",
        tech: ["Next.js", "Three.js", "Supabase"],
        title: "MCU Chronoverse",
    },
    {
        description:
            "Moderate a Discord server, reward members as they level up and run a server economy.",
        featured: "shield",
        repo: {
            href: "https://github.com/Valhalla-Development/Ragnarok",
        },
        subtitle: "Discord bot",
        tech: ["TypeScript", "discord.js", "discordx"],
        title: "Ragnarok",
    },
    {
        description:
            "The home of Valhalla Development. Browse our projects, meet the team and request a key for the Valhalla API.",
        link: {
            href: "/",
            label: "Visit site",
        },
        repo: {
            href: "https://github.com/Valhalla-Development/ValhallaPortal",
        },
        subtitle: "Portfolio & hub",
        tech: ["Next.js", "React", "Tailwind CSS", "Three.js"],
        title: "Valhalla Portal",
    },
    {
        description: "Search TMDB and fetch movie and TV details from IMDb in a Node.js app.",
        npm: {
            href: "https://www.npmjs.com/package/@valhalladev/movier",
        },
        repo: {
            href: "https://github.com/Valhalla-Development/movier",
        },
        subtitle: "Movie & TV data library",
        tech: ["TypeScript", "TMDB"],
        title: "Movier",
    },
    {
        description:
            "Tracks scene release boards and immediately notifies Discord servers so fans never miss a drop.",
        repo: {
            href: "https://github.com/Valhalla-Development/PreWatch",
        },
        subtitle: "Scene release alerts",
        tech: ["TypeScript", "discord.js", "discordx"],
        title: "PreWatch",
    },
    {
        description:
            "Rust-backed API that manages YouTube downloads, cleanup, and file serving with a minimal web interface for monitoring progress.",
        repo: {
            href: "https://github.com/Valhalla-Development/Snatchr",
        },
        subtitle: "Video download API",
        tech: ["Rust", "Axum", "Tokio", "yt-dlp", "Docker"],
        title: "Snatchr",
    },
    {
        description:
            "discordx + discord.js v14 boilerplate with command logging, error channels, and hybrid sharding ready for fast bot launches.",
        repo: {
            href: "https://github.com/Valhalla-Development/ValkyrieCore",
        },
        subtitle: "Discord bot template",
        tech: ["TypeScript", "discord.js", "discordx"],
        title: "ValkyrieCore",
    },
    {
        description:
            "Watches Reddit RSS feeds and relays new posts to Discord channels with webhook-driven embeds and lightweight filtering.",
        repo: {
            href: "https://github.com/Valhalla-Development/RedditToDiscordNotifications",
        },
        subtitle: "Automation script",
        tech: ["TypeScript", "RSS", "Discord Webhooks"],
        title: "RedditToDiscordNotifications",
    },
    {
        description:
            "Monitors a directory for new files and automatically uploads them to your Zipline instance.",
        repo: {
            href: "https://github.com/Valhalla-Development/ZiplineAutoUpload",
        },
        subtitle: "Automation script",
        tech: ["Python"],
        title: "ZiplineAutoUpload",
    },
    {
        description:
            "Shared your Trakt watch activity on Discord. ReelSignal now supports Trakt, Plex and Jellyfin.",
        link: { href: "https://reelsignal.valhalladev.org/", label: "Get ReelSignal" },
        repo: {
            href: "https://github.com/Valhalla-Development/TraktDiscordPresence",
        },
        statusTag: { text: "Archived", variant: "archived" },
        subtitle: "Discord Rich Presence",
        tech: ["TypeScript", "Trakt API", "Discord RPC"],
        title: "TraktDiscordPresence",
    },
    {
        description:
            "Wire up an OpenAI Assistant in Discord with this bot that routes conversations through GPT models while staying chat-native.",
        repo: {
            href: "https://github.com/Valhalla-Development/DiscordGPT",
        },
        statusTag: { text: "Archived", variant: "archived" },
        subtitle: "Assistant bot",
        tech: ["TypeScript", "discord.js", "discordx", "OpenAI"],
        title: "DiscordGPT",
    },
    {
        description:
            "Community-focused Discord bot that keeps light moderation, playful commands, and server helpers within reach using discordx decorators.",
        repo: {
            href: "https://github.com/Valhalla-Development/Wilbur",
        },
        statusTag: { text: "Archived", variant: "archived" },
        subtitle: "Discord utility bot",
        tech: ["TypeScript", "discord.js", "discordx"],
        title: "Wilbur",
    },
    {
        description:
            "Legacy bot that monitored other bots and relayed their health graciously; code remains for glimpsing earlier experimentation.",
        repo: {
            href: "https://github.com/Valhalla-Development/TheSeer",
        },
        statusTag: { text: "Archived", variant: "archived" },
        subtitle: "Discord bot",
        tech: ["TypeScript", "discord.js", "discordx"],
        title: "The Seer",
    },
    {
        description:
            "Custom bot built for the Bigscreen VR community. The project is archived and remains a reference for immersive Discord integrations.",
        repo: {
            href: "https://github.com/Valhalla-Development/CineSquad",
        },
        statusTag: { text: "Archived", variant: "archived" },
        subtitle: "Discord bot",
        tech: ["TypeScript", "discord.js", "discordx"],
        title: "CineSquad",
    },
];

export const activeProjects = projects.filter(
    (project) => project.statusTag?.variant !== "archived"
);
export const archivedProjects = projects.filter(
    (project) => project.statusTag?.variant === "archived"
);
export const featuredProjects = activeProjects.filter((project) => project.featured);
