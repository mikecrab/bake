"use client";

import { useCart } from "@/context/CartContext";
import type { Product } from "@/types";
import { cn } from "@/utils/cn";
import { useState } from "react";

interface AddToCartButtonProps {
    product: Product;
    campaignId: string;
    className?: string;
    label?: string;
}

export function AddToCartButton({ product, campaignId, className, label = "Add to Order" }: AddToCartButtonProps) {
    const { addItem } = useCart();
    const [added, setAdded] = useState(false);

    const handleAdd = () => {
        addItem(product, campaignId);
        setAdded(true);
        setTimeout(() => setAdded(false), 2000); // Reset feedback after 2s
    };

    return (
        <button
            onClick={handleAdd}
            disabled={product.stock_level === 0 || added}
            className={cn(className, "disabled:opacity-80 disabled:cursor-not-allowed transition-all duration-300")}
        >
            {product.stock_level === 0 ? "Join Waitlist" : (added ? "Added!" : label)}
        </button>
    );
}
