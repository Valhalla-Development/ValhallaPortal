"use client";

import { type ReactNode, useEffect, useState } from "react";
import Footer from "./footer";
import Loader from "./loader";
import Navbar from "./navbar";
import PetWalker from "./pets/pet-walker";
import VantaFogBackground from "./vanta-fog";

interface AppShellProps {
    children: ReactNode;
}

export default function AppShell({ children }: AppShellProps) {
    const [launching, setLaunching] = useState(true);

    useEffect(() => {
        // The overlay fades independently of hydration and the optional WebGL effect.
        const timer = window.setTimeout(() => setLaunching(false), 900);
        return () => window.clearTimeout(timer);
    }, []);

    return (
        <div className="relative isolate min-h-screen overflow-x-clip text-foreground">
            <VantaFogBackground />
            <div className="relative z-10">
                <a
                    className="sr-only z-100 rounded-full bg-foreground px-4 py-2 font-semibold text-background text-sm focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
                    href="#content"
                >
                    Skip to content
                </a>
                <Navbar />
                <main id="content">{children}</main>
                {!launching && <PetWalker />}
                <Footer />
            </div>
            {launching && (
                <div
                    aria-hidden
                    className="launch-overlay pointer-events-none fixed inset-0 z-50 flex flex-col items-center justify-center bg-background"
                >
                    <Loader />
                    <p className="mt-6 text-foreground/70 text-xs uppercase tracking-[0.35em]">
                        Launching Valhalla
                    </p>
                </div>
            )}
        </div>
    );
}
