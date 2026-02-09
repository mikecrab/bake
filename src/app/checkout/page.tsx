"use client";

import { useCart } from "@/context/CartContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function CheckoutPage() {
    const { items, total, removeItem } = useCart();

    const [isLoading, setIsLoading] = useState(false);

    const handleCheckout = async () => {
        setIsLoading(true);
        try {
            const response = await fetch("/api/checkout_sessions", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ items }),
            });

            const data = await response.json();

            if (data.url) {
                window.location.href = data.url;
            } else {
                alert("Checkout failed: " + data.error);
                setIsLoading(false);
            }
        } catch (error) {
            console.error("Checkout Request Error:", error);
            alert("Something went wrong. Please try again.");
            setIsLoading(false);
        }
    };

    if (items.length === 0) {
        return (
            <main className="min-h-screen bg-[#0F0F0F] text-[#F9F5F1]">
                <Navbar />
                <div className="h-[80vh] flex flex-col items-center justify-center space-y-6">
                    <h1 className="font-serif text-4xl text-[#E6DCCD]">Your Cart is Empty</h1>
                    <Link href="/" className="px-8 py-3 bg-[#C68E59] text-white uppercase tracking-widest text-sm hover:bg-[#A06D3E] transition-colors">
                        Return to Shop
                    </Link>
                </div>
                <Footer />
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-[#0F0F0F] text-[#F9F5F1] pb-20">
            <Navbar />

            <div className="max-w-4xl mx-auto pt-32 px-6">
                <h1 className="font-serif text-4xl mb-12 text-[#E6DCCD] border-b border-[#F9F5F1]/10 pb-6">Your Order</h1>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {/* Cart Items */}
                    <div className="md:col-span-2 space-y-8">
                        {items.map((item) => (
                            <div key={item.id} className="flex gap-6 items-start bg-[#1a1613] p-4 rounded-sm border border-[#C68E59]/10">
                                <div className="relative w-24 h-24 bg-[#2C2520] shrink-0">
                                    <Image
                                        src={item.image_url}
                                        alt={item.name}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <div className="flex-1">
                                    <div className="flex justify-between items-start">
                                        <h3 className="font-serif text-xl text-[#E6DCCD]">{item.name}</h3>
                                        <button
                                            onClick={() => removeItem(item.id)}
                                            className="text-[#8C847E] hover:text-red-400 text-xs uppercase tracking-widest"
                                        >
                                            Remove
                                        </button>
                                    </div>
                                    <p className="text-[#C68E59] mt-1">${(item.price / 100).toFixed(2)}</p>
                                    <div className="mt-4 flex items-center gap-4">
                                        <span className="text-sm text-[#8C847E]">Qty: {item.quantity}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Summary */}
                    <div className="md:col-span-1">
                        <div className="bg-[#1a1613] p-8 rounded-sm border border-[#C68E59]/10 sticky top-32">
                            <h2 className="font-serif text-2xl text-[#E6DCCD] mb-6">Summary</h2>

                            <div className="space-y-4 text-sm text-[#8C847E] border-b border-[#F9F5F1]/10 pb-6">
                                <div className="flex justify-between">
                                    <span>Subtotal</span>
                                    <span>${(total / 100).toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Shipping</span>
                                    <span>Calculated next</span>
                                </div>
                            </div>

                            <div className="flex justify-between items-center py-6">
                                <span className="font-serif text-xl text-[#E6DCCD]">Total</span>
                                <span className="font-serif text-xl text-[#C68E59]">${(total / 100).toFixed(2)}</span>
                            </div>

                            <button
                                onClick={handleCheckout}
                                disabled={isLoading}
                                className="w-full py-4 bg-[#C68E59] text-white uppercase tracking-[0.2em] text-xs font-bold hover:bg-[#A06D3E] transition-all shadow-lg disabled:opacity-50 disabled:cursor-wait"
                            >
                                {isLoading ? "Processing..." : "Checkout"}
                            </button>
                            <p className="text-center text-xs text-[#5D5550] mt-4">Secure checkout powered by Stripe</p>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
