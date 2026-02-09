"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";

export function SuccessToast() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { clearCart } = useCart();
    const [showSuccess, setShowSuccess] = useState(false);

    useEffect(() => {
        if (searchParams.get("success")) {
            setShowSuccess(true);
            clearCart();

            // Use history API to clean URL without triggering a Next.js server refresh (avoids _rsc loop)
            const newUrl = window.location.pathname;
            window.history.replaceState({}, '', newUrl);

            const timer = setTimeout(() => setShowSuccess(false), 5000);
            return () => clearTimeout(timer);
        }
    }, [searchParams, clearCart, router]);

    if (!showSuccess) return null;

    return (
        <div className="fixed top-24 right-4 md:right-8 z-50 animate-in slide-in-from-right duration-500">
            <div className="bg-[#1a1613] border border-[#C68E59] text-[#E6DCCD] px-6 py-4 shadow-2xl flex items-center gap-4 max-w-sm">
                <div className="h-8 w-8 rounded-full bg-[#C68E59]/20 flex items-center justify-center text-[#C68E59]">
                    ✓
                </div>
                <div>
                    <h4 className="font-serif text-lg text-[#C68E59]">Order Confirmed</h4>
                    <p className="text-sm text-[#8C847E]">Thank you. Your order is being prepared in the dark.</p>
                </div>
                <button onClick={() => setShowSuccess(false)} className="text-[#8C847E] hover:text-white ml-2">×</button>
            </div>
        </div>
    );
}
