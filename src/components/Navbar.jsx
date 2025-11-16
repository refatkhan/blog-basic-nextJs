"use client";
import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <nav className="w-full bg-white shadow-sm sticky top-0 z-50 flex justify-center">
            <div className="max-w-6xl w-[90%] mx-auto px-6 py-4 flex items-center justify-between">
                {/* LOGO */}
                <Link href="/" className="flex items-center gap-2">
                    <span className="text-xl font-bold text-[var(--brand-700)]">
                        Article<span className="text-[var(--brand-500)]">Ark</span>
                    </span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-6">
                    <Link href="/" className="text-sm text-[var(--brand-700)]">Home</Link>
                    <Link href="/blogs" className="text-sm text-[var(--brand-700)]">Blogs</Link>
                    <Link href="/categories" className="text-sm text-[var(--brand-700)]">Category</Link>
                    <Link href="/about" className="text-sm text-[var(--brand-700)]">About</Link>
                    <Link href="/contact" className="text-sm text-[var(--brand-700)]">Contact Us</Link>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-[var(--brand-700)]"
                    onClick={() => setOpen(!open)}
                    aria-label="Toggle menu"
                >
                    <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </button>
            </div>

            {/* Mobile Dropdown (full-width but content uses same inner padding) */}
            {open && (
                <div className="md:hidden bg-white shadow-inner">
                    <div className="w-[90%] mx-auto px-6 pb-4 space-y-3">
                        <Link href="/" className="block text-[var(--brand-700)]">Home</Link>
                        <Link href="/blogs" className="block text-[var(--brand-700)]">Blogs</Link>
                        <Link href="/categories" className="block text-[var(--brand-700)]">Category</Link>
                        <Link href="/about" className="block text-[var(--brand-700)]">About</Link>
                        <Link href="/contact" className="block text-[var(--brand-700)]">Contact Us</Link>

                        <Link
                            href="/subscribe"
                            className="block px-5 py-2 bg-[var(--brand-500)] text-white rounded-lg text-center mt-2"
                        >
                            Subscribe
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    );
}
