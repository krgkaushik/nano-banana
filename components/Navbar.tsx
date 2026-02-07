"use client";
import React, { useState } from 'react';
import { useScroll, useMotionValueEvent, motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';

export default function Navbar() {
    const { scrollY } = useScroll();
    const [scrolled, setScrolled] = useState(false);

    useMotionValueEvent(scrollY, "change", (latest) => {
        setScrolled(latest > 50);
    });

    return (
        <motion.nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4 flex items-center justify-between ${scrolled ? 'bg-white/10 backdrop-blur-xl border-b border-white/20' : 'bg-transparent'
                }`}
        >
            {/* Brand */}
            <div className="flex items-center gap-2 cursor-pointer">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-orange-500">
                    <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" fill="url(#paint0_linear)" />
                    <defs>
                        <linearGradient id="paint0_linear" x1="3" y1="2" x2="21" y2="22" gradientUnits="userSpaceOnUse">
                            <stop stopColor="#F97316" />
                            <stop offset="1" stopColor="#EC4899" />
                        </linearGradient>
                    </defs>
                </svg>
                <span className="text-2xl font-bold bg-clip-text text-transparent bg-linear-to-r from-orange-500 to-pink-500 hidden sm:block">
                    Created by Kaushik
                </span>
            </div>

            {/* CTA */}
            <button className="group relative px-6 py-2 rounded-full bg-black text-white overflow-hidden transition-transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-orange-500/20">
                <div className="absolute inset-0 bg-linear-to-r from-orange-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="relative flex items-center gap-2 font-medium">
                    Order Now <ShoppingBag size={18} />
                </span>
            </button>
        </motion.nav>
    );
}
