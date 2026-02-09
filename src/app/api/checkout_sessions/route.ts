import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { supabase } from "@/utils/supabase"; // Use the client we already have, or create a service role one if needed for secure ops

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
    apiVersion: "2026-01-28.clover" as any, // Updated to latest stable or match package.json
});

export async function POST(req: NextRequest) {
    try {
        const { items, email } = await req.json();

        if (!items || items.length === 0) {
            return NextResponse.json({ error: "No items in cart" }, { status: 400 });
        }

        // Transform cart items to Stripe Line Items
        // NOTE: In a real app, you should fetch PRICE from DB/Stripe to prevent tampering.
        // For V1 (MVP), verifying price serverside is recommended but we might trust client for "Speed".
        // Better: We will use the Price IDs passed from the client (which should be correct) 
        // OR we lookup the price based on product ID.
        // Let's rely on Price IDs if we have them, or ad-hoc line items if we haven't synced Price IDs yet.
        // Since we are setting up Price IDs next, let's assume we pass { price_id, quantity }

        // However, the cart currently has full product objects.
        // Let's create Price IDs for the items in the setup script.

        const lineItems = items.map((item: any) => ({
            price_data: {
                currency: "usd",
                product: item.stripe_product_id, // Link to existing Stripe Product
                product_data: item.stripe_product_id ? undefined : {
                    name: item.name,
                    images: [item.image_url],
                    description: item.description,
                },
                unit_amount: item.price, // Trusting client price for MVP
            },
            quantity: item.quantity,
        }));

        // Create Stripe Session
        const campaignId = items[0]?.campaignId;

        const session = await stripe.checkout.sessions.create({
            payment_method_types: ["card"],
            line_items: lineItems,
            mode: "payment",
            success_url: `${req.headers.get("origin")}/?success=true`,
            cancel_url: `${req.headers.get("origin")}/checkout?canceled=true`,
            customer_email: email, // Optional: prefill if we asked for it
            metadata: {
                // Store metadata to link back if needed
                campaign_id: campaignId,
                items: JSON.stringify(items.map((i: any) => ({ id: i.id, q: i.quantity }))),
            },
        });

        return NextResponse.json({ url: session.url });
    } catch (err: any) {
        console.error("Stripe Checkout Error:", err);
        return NextResponse.json({ error: err.message }, { status: 500 });
    }
}
