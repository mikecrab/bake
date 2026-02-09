"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

export function Navbar() {
    const { count } = useCart();

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-[#F9F5F1]/80 border-b border-[#2C2520]/5">
            <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
                <Link href="/" className="font-serif text-2xl tracking-widest text-[#2C2520] hover:opacity-80 transition-opacity">
                    ARTISAN BAKERY
                </Link>
                <div className="flex items-center gap-6">

                    <Link href="/about" className="hidden md:block text-sm tracking-widest text-[#8C847E] hover:text-[#C68E59] transition-colors">
                        ABOUT
                    </Link>
                    <Link href="/checkout" className="relative group text-[#2C2520] hover:text-[#C68E59] transition-colors">
                        <ShoppingBag className="w-5 h-5" />
                        {count > 0 && (
                            <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#C68E59] text-[10px] text-white">
                                {count}
                            </span>
                        )}
                    </Link>
                </div>
            </div>
        </nav>
    );
}
