import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { supabase } from "@/utils/supabase";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
    apiVersion: "2026-01-28.clover" as any, // Matching version used in checkout route
});

// This is the secret from the Stripe Dashboard > Developers > Webhooks
const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;

export async function POST(req: NextRequest) {
    const body = await req.text();
    const sig = req.headers.get("stripe-signature") as string;

    let event: Stripe.Event;

    try {
        if (!endpointSecret) throw new Error("Missing STRIPE_WEBHOOK_SECRET");
        event = stripe.webhooks.constructEvent(body, sig, endpointSecret);
    } catch (err: any) {
        console.error(`Webhook Signature Error: ${err.message}`);
        return NextResponse.json({ error: `Webhook Error: ${err.message}` }, { status: 400 });
    }

    // Handle the event
    if (event.type === "checkout.session.completed") {
        const session = event.data.object as Stripe.Checkout.Session;

        // 1. Extract Order Details
        // We stored the items in metadata for easy access
        const itemsJson = session.metadata?.items || "[]";
        const items = JSON.parse(itemsJson); // [{ id: "...", q: 1 }]
        const campaignId = session.metadata?.campaign_id;

        // 2. Insert into 'orders' table
        const { error: orderError } = await supabase.from("orders").insert({
            stripe_session_id: session.id,
            customer_email: session.customer_details?.email || session.customer_email,
            total_amount: session.amount_total,
            status: "paid", // It's strictly paid if we are here
            items: items, // Storing the snapshot
            campaign_id: campaignId // Link the order to the campaign
        });

        if (orderError) {
            console.error("Error inserting order:", orderError);
            return NextResponse.json({ error: "DB Insert Failed" }, { status: 500 });
        }

        // 3. Decrement Stock Levels (Securely via RPC)
        if (campaignId) {
            for (const item of items) {
                const { error: rpcError } = await supabase.rpc('decrement_stock', {
                    p_product_id: item.id,
                    p_quantity: item.q,
                    p_campaign_id: campaignId
                });

                if (rpcError) {
                    console.error(`Failed to decrement stock for ${item.id}:`, rpcError);
                }
            }
        }
    }

    return NextResponse.json({ received: true });
}
