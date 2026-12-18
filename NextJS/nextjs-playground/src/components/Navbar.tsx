"use client";
import Link from "next/link";
import { useState } from "react";

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const links = [
        { name: "Main", href: "/" },
        { name: "About Me", href: "/about" },
        { name: "Projects", href: "/projects" },
        { name: "Contact Me", href: "/contact" },
    ];
    return (
        <nav className="w-full border-b border-zinc-800 bg-zinc-950">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
                <Link href="/" className="text-xl font-semibold">
                    Jack Travers
                </Link>

                <div className="hidden md:flex gap-6 text-sm text-zinc-400">
                    {links.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="transition-colors hover:text-white"
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>
                <button
                    type="button"
                    className="md:hidden"
                    onClick={() => setIsOpen((previous) => !previous)}
                    aria-expanded={isOpen}
                >
                    {isOpen ? "Close" : "Menu"}
                </button>
            </div>
            {isOpen && (
                <div className="flex flex-col gap-4 border-t border-zinc-800 px-6 py-4 md:hidden">
                    {links.map((link) => (
                        <Link key={link.href} href={link.href} onClick={() => setIsOpen(false)}>
                            {link.name}
                        </Link>
                    ))}
                </div>
            )}
        </nav>
    );
}
