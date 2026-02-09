import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { supabase } from "@/utils/supabase";
import Image from "next/image";
import { cn } from "@/utils/cn";
import { AddToCartButton } from "@/components/AddToCartButton";
import { SuccessToast } from "@/components/SuccessToast";

export const dynamic = 'force-dynamic';
export const revalidate = 0; // Disable caching for real-time inventory

export default async function Home() {
  // Client logic moved to <SuccessToast />

  // 1. Fetch the active 'open' campaign
  const { data: campaign, error: campaignError } = await supabase
    .from('campaigns')
    .select('*')
    .eq('status', 'open')
    .single();

  if (campaignError || !campaign) {
    if (campaignError && campaignError.code !== 'PGRST116') { // PGRST116 is "no rows found"
      console.error('Error fetching campaign:', campaignError);
    }

    // No active campaign? Show "Ovens Cooling"
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#0F0F0F] text-[#F9F5F1] font-serif">
        <div className="text-center p-8 border border-[#C68E59]/20 bg-white/5 backdrop-blur-sm">
          <h1 className="text-2xl mb-4">The Ovens Are Cooling Down...</h1>
          <p className="text-[#8C847E]">No active drops at the moment. Check back soon.</p>
        </div>
      </main>
    );
  }

  // 2. Fetch products for this campaign
  const { data: campaignProducts, error: productsError } = await supabase
    .from('campaign_products')
    .select(`
      stock_level,
      product:products (*)
    `)
    .eq('campaign_id', campaign.id);

  if (productsError) {
    console.error('Error fetching campaign products:', productsError);
    return null; // Or error UI
  }

  // 3. Transform data: Merge product details with campaign-specific stock
  const products = campaignProducts?.map((cp: any) => ({
    ...cp.product,
    stock_level: cp.stock_level // Override global stock with batch stock
  })) || [];

  // Fallback if no products found in empty campaign
  if (products.length === 0) {
    return (
      <main className="min-h-screen pb-20 selection:bg-[#C68E59] selection:text-white bg-[#0F0F0F]">
        <Navbar />
        <div className="h-[85vh] flex items-center justify-center">
          <p className="font-serif text-[#F9F5F1] text-xl">Our shelves are currently empty. Check back specifically!</p>
        </div>
        <Footer />
      </main>
    )
  }

  // Find specific products by name to ensure consistent UI placement regardless of sort order
  const stickyDate = products?.find(p => p.name === 'Sticky Date Cake');
  const brownies = products?.find(p => p.name === 'Artisan Brownies');

  return (
    <main className="min-h-screen pb-20 selection:bg-[#C68E59] selection:text-white bg-[#0F0F0F] text-[#F9F5F1]">
      <Navbar />
      <SuccessToast />

      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        {/* Background - Dark & Moody */}
        <div className="absolute inset-0 bg-[#0F0F0F]">
          <Image
            src="https://placehold.co/1920x1080/1a1613/C68E59?text=Dark+Kitchen+Ambience"
            alt="Background Texture"
            fill
            className="object-cover opacity-30 mix-blend-overlay"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0F0F0F]/80 via-transparent to-[#0F0F0F]" />
        </div>

        <div className="relative z-20 text-center space-y-8 max-w-4xl px-6 pt-20">
          <span className="text-[#C68E59] tracking-[0.3em] text-xs uppercase font-medium border border-[#C68E59]/30 px-4 py-2 rounded-full backdrop-blur-sm">
            Weekly Drop &bull; Limited Quantities
          </span>
          <h1 className="font-serif text-6xl md:text-9xl text-[#E6DCCD] leading-[0.9] tracking-tight">
            The<br /> <span className="italic text-[#C68E59]">Essentials</span>
          </h1>
          <p className="text-[#8C847E] font-light text-xl max-w-lg mx-auto leading-relaxed">
            Two perfected recipes. One weekly opportunity. <br />Comfort sourced from the dark.
          </p>
        </div>
      </section>

      {/* The Asymmetric Grid (Signature + Sidekick) */}
      <section id="menu" className="max-w-[1400px] mx-auto px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">

          {/* 1. Sticky Date Cake (Signature - Spans 2 Columns) */}
          {stickyDate && (
            <div className="md:col-span-2 group relative bg-[#1a1613] rounded-sm overflow-hidden border border-[#C68E59]/10 hover:border-[#C68E59]/30 transition-colors duration-500">
              <div className="relative aspect-[16/10] md:h-[800px] w-full overflow-hidden">
                <Image
                  src={stickyDate.image_url}
                  alt={stickyDate.name}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute top-6 left-6 z-10">
                  <span className="bg-[#C68E59] text-white px-4 py-1 text-xs uppercase tracking-widest font-bold shadow-lg">
                    The Signature
                  </span>
                </div>
                {stickyDate.stock_level === 0 && (
                  <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-20">
                    <span className="border border-white/30 px-10 py-4 text-white tracking-widest uppercase text-lg font-serif">Sold Out</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-transparent to-transparent opacity-90" />
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between items-end border-b border-[#F9F5F1]/10 pb-4 mb-4">
                    <h3 className="font-serif text-4xl md:text-6xl text-[#E6DCCD]">{stickyDate.name}</h3>
                    <p className="font-serif text-3xl text-[#C68E59]">${(stickyDate.price / 100).toFixed(2)}</p>
                  </div>
                  <p className="text-[#8C847E] text-lg md:text-xl leading-relaxed max-w-2xl">
                    {stickyDate.description} Ideally served warm with a dollop of cream. A timeless comfort that defines our kitchen.
                  </p>
                </div>

                <div className="flex flex-col md:flex-row gap-6 items-start md:items-center pt-4">
                  <AddToCartButton
                    product={stickyDate}
                    campaignId={campaign.id}
                    className="w-full md:w-auto px-12 py-5 bg-[#E6DCCD] text-[#0F0F0F] uppercase tracking-[0.2em] text-xs font-bold hover:bg-[#C68E59] hover:text-white transition-all shadow-lg"
                  />
                  {stickyDate.stock_level > 0 && (
                    <span className="flex items-center gap-2 text-[#C68E59] text-xs uppercase tracking-widest">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C68E59] opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C68E59]"></span>
                      </span>
                      {stickyDate.stock_level} Remaining
                    </span>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* 2. Brownies (Sidekick - Spans 1 Column) */}
          {brownies && (
            <div className="md:col-span-1 group relative bg-[#1a1613] rounded-sm overflow-hidden border border-[#C68E59]/10 hover:border-[#C68E59]/30 transition-colors duration-500 flex flex-col">
              <div className="relative aspect-[3/4] md:flex-1 w-full overflow-hidden">
                <Image
                  src={brownies.image_url}
                  alt={brownies.name}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                {brownies.stock_level === 0 && (
                  <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-20">
                    <span className="border border-white/30 px-6 py-3 text-white tracking-widest uppercase text-sm font-serif">Sold Out</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-transparent to-transparent opacity-80" />
              </div>

              <div className="p-8 space-y-6 bg-[#1a1613] relative z-20 mt-[-20%]">
                <div className="space-y-2">
                  <div className="border-b border-[#F9F5F1]/10 pb-4 mb-4">
                    <h3 className="font-serif text-3xl text-[#E6DCCD]">{brownies.name}</h3>
                    <p className="font-serif text-2xl text-[#C68E59] mt-2">${(brownies.price / 100).toFixed(2)}</p>
                  </div>
                  <p className="text-[#8C847E] text-base leading-relaxed">
                    {brownies.description}
                  </p>
                </div>

                <div className="flex flex-col gap-4 pt-2">
                  <AddToCartButton
                    product={brownies}
                    campaignId={campaign.id}
                    className="w-full px-8 py-4 bg-[#2C2520] text-[#E6DCCD] border border-[#E6DCCD]/20 uppercase tracking-[0.2em] text-xs font-bold hover:bg-[#C68E59] hover:text-white hover:border-[#C68E59] transition-all shadow-lg"
                  />
                  {brownies.stock_level > 0 && (
                    <span className="text-center text-[#5D5550] text-xs uppercase tracking-widest">
                      Using Belgian Chocolate &bull; {brownies.stock_level} Left
                    </span>
                  )}
                </div>
              </div>
            </div>
          )}

        </div>
      </section>

      <Footer />
    </main>
  );
}
