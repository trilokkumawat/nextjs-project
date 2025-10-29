"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="w-full bg-gradient-to-r from-blue-600 via-blue-500 to-purple-600 shadow-lg sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-6">
                <nav className="flex justify-between items-center py-4">
                    {/* Logo */}
                    <Link
                        href="/"
                        className="text-2xl font-bold text-white hover:text-blue-100 transition-colors flex items-center gap-2"
                    >
                        <span className="text-3xl">🚀</span>
                        <span className="bg-clip-text bg-gradient-to-r from-white to-blue-100">
                            My Company
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        <Link
                            href="/"
                            className="text-white hover:text-blue-100 font-medium transition-colors duration-300 relative group"
                        >
                            Home
                            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
                        </Link>
                        <Link
                            href="/service"
                            className="text-white hover:text-blue-100 font-medium transition-colors duration-300 relative group"
                        >
                            Service
                            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
                        </Link>
                        <Link
                            href="/about-us"
                            className="text-white hover:text-blue-100 font-medium transition-colors duration-300 relative group"
                        >
                            About Us
                            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
                        </Link>
                        <Link
                            href="/contact-us"
                            className="text-white hover:text-blue-100 font-medium transition-colors duration-300 relative group"
                        >
                            Contact Us
                            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
                        </Link>
                        <Link
                            href="/contact-us"
                            className="px-6 py-2 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                        >
                            Get Started
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-white focus:outline-none"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Toggle menu"
                    >
                        <svg
                            className="w-6 h-6"
                            fill="none"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            {isOpen ? (
                                <path d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </nav>

                {/* Mobile Navigation */}
                {isOpen && (
                    <div className="md:hidden pb-4 space-y-3 animate-fadeIn">
                        <Link
                            href="/"
                            className="block text-white hover:text-blue-100 font-medium py-2 transition-colors"
                            onClick={() => setIsOpen(false)}
                        >
                            Home
                        </Link>
                        <Link
                            href="/service"
                            className="block text-white hover:text-blue-100 font-medium py-2 transition-colors"
                            onClick={() => setIsOpen(false)}
                        >
                            Service
                        </Link>
                        <Link
                            href="/about-us"
                            className="block text-white hover:text-blue-100 font-medium py-2 transition-colors"
                            onClick={() => setIsOpen(false)}
                        >
                            About Us
                        </Link>
                        <Link
                            href="/contact-us"
                            className="block text-white hover:text-blue-100 font-medium py-2 transition-colors"
                            onClick={() => setIsOpen(false)}
                        >
                            Contact Us
                        </Link>
                        <Link
                            href="/contact-us"
                            className="block text-center px-6 py-2 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-colors mt-4"
                            onClick={() => setIsOpen(false)}
                        >
                            Get Started
                        </Link>
                    </div>
                )}
            </div>
        </header>
    );
}
