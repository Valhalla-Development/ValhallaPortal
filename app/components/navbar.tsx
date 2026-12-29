"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export default function Navbar() {
    const pathname = usePathname();
    const [visible, setVisible] = useState(true);
    const lastScrollYRef = useRef(0);

    const SCROLL_THRESHOLD = 50;

    // Hide/show navbar based on manual scroll position and direction
    useEffect(() => {
        const handleScroll = () => {
            const current = window.scrollY || 0;
            const last = lastScrollYRef.current;

            if (current < SCROLL_THRESHOLD) {
                setVisible(true);
            } else if (current > last) {
                // Scrolling down
                setVisible(false);
            } else {
                // Scrolling up
                setVisible(true);
            }

            lastScrollYRef.current = current;
        };

        // Initialize on mount so first load has a correct state
        handleScroll();

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Ensure navbar is visible whenever the route changes and reset scroll tracking
    useEffect(() => {
        setVisible(true);
        if (typeof window !== "undefined") {
            lastScrollYRef.current = window.scrollY || 0;
        }
    }, [pathname]);

    const links = [
        { href: "/", label: "Home" },
        { href: "/portfolio", label: "Portfolio" },
        { href: "/about", label: "About" },
        { href: "/team", label: "Team" },
    ];

    return (
        <nav
            className={`fixed top-5 left-1/2 z-50 w-max max-w-[calc(100vw-1.5rem)] -translate-x-1/2 rounded-full border border-foreground/15 bg-background/90 px-4 py-2.5 shadow-sm backdrop-blur-md transition-[translate,opacity] duration-200 focus-within:translate-y-0 focus-within:opacity-100 sm:px-6 sm:py-3 ${
                visible ? "translate-y-0 opacity-100" : "-translate-y-24 opacity-0"
            }`}
        >
            <div className="flex flex-wrap items-center justify-center gap-3 text-sm sm:gap-8 sm:text-base min-[360px]:gap-5">
                {links.map((link) => {
                    const isActive = pathname === link.href;
                    return (
                        <Link
                            aria-current={isActive ? "page" : undefined}
                            className={`relative transition-colors ${
                                isActive ? "font-medium" : "opacity-70 hover:opacity-100"
                            }`}
                            href={link.href}
                            key={link.href}
                        >
                            <span className="relative z-10">{link.label}</span>
                            {isActive && (
                                <span className="absolute inset-x-0 -bottom-1 mx-auto h-px w-full bg-linear-to-r from-transparent via-red-500 to-transparent" />
                            )}
                        </Link>
                    );
                })}
            </div>
        </nav>
    );
}
