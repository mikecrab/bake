import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { supabase } from "@/utils/supabase";
import type { Product } from "@/types";
import Image from "next/image";
import Link from "next/link";

export default async function Home() {
  const { data: products, error } = await supabase
    .from('products')
    .select('*');

  if (error) {
    console.error('Error fetching products:', error);
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#F9F5F1] text-[#2C2520] font-serif">
        <div className="text-center p-8 border border-[#C68E59]/20 bg-white/50 backdrop-blur-sm">
          <h1 className="text-2xl mb-4">The Ovens Are Cooling Down...</h1>
          <p className="text-[#8C847E]">We encountered an issue loading our menu. Please try refreshing.</p>
        </div>
      </main>
    );
  }

  // Fallback if no products found or empty
  if (!products || products.length === 0) {
    return (
      <main className="min-h-screen pb-20 selection:bg-[#C68E59] selection:text-white">
        <Navbar />
        <div className="h-[85vh] flex items-center justify-center">
          <p className="font-serif text-[#2C2520] text-xl">Our shelves are currently empty. Check back specifically!</p>
        </div>
        <Footer />
      </main>
    )
  }

  // Sort/Distinguish Main vs Secondary (assuming ID 1 is Sticky Date or logic needed)
  // For now, taking the first product as featured
  const featuredProduct = products[0];
  const secondaryProducts = products.slice(1);

  return (
    <main className="min-h-screen pb-20 selection:bg-[#C68E59] selection:text-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        {/* Background - Warm, Inviting Texture */}
        <div className="absolute inset-0 bg-[#F9F5F1]">
          <Image
            src="https://placehold.co/1920x1080/F5EFE9/C68E59?text=Warm+Kitchen+Texture"
            alt="Background Texture"
            fill
            className="object-cover opacity-40 mix-blend-multiply"
            priority
          />
        </div>

        <div className="relative z-20 text-center space-y-8 max-w-3xl px-6 pt-20">
          <span className="text-[#C68E59] tracking-[0.2em] text-sm uppercase font-medium">Small Batch &bull; Comfort Crafted</span>
          <h1 className="font-serif text-6xl md:text-8xl text-[#2C2520] leading-[0.9]">
            Warmth in <br /> <span className="italic text-[#C68E59]">Every Slice</span>
          </h1>
          <p className="text-[#8C847E] font-light text-xl max-w-lg mx-auto leading-relaxed">
            Rustic, homemade bakes delivered fresh to your door. Weekly drops of pure comfort.
          </p>

        </div>
      </section>

      {/* Featured Product Section */}
      <section id="featured" className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <span className="text-[#C68E59] tracking-widest uppercase text-xs font-semibold">The Signature</span>
          <h2 className="font-serif text-4xl text-[#2C2520] mt-3">Our Famous {featuredProduct.name}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Large Featured Image */}
          <div className="relative aspect-[4/5] md:aspect-square bg-[#E6DCCD] overflow-hidden rounded-sm shadow-xl shadow-[#C68E59]/10">
            <Image
              src={featuredProduct.image_url}
              alt={featuredProduct.name}
              fill
              className="object-cover"
            />
            {featuredProduct.stock_level === 0 && (
              <div className="absolute inset-0 bg-[#F9F5F1]/80 backdrop-blur-sm flex items-center justify-center">
                <span className="border border-[#2C2520]/20 px-8 py-3 text-[#2C2520] tracking-widest uppercase text-sm font-serif">Sold Out</span>
              </div>
            )}
          </div>

          {/* Featured Product Details */}
          <div className="space-y-8 max-w-lg mx-auto md:mx-0">
            <div className="space-y-4">
              <h3 className="font-serif text-3xl md:text-5xl text-[#2C2520]">{featuredProduct.name}</h3>
              <p className="font-serif text-2xl text-[#C68E59]">${(featuredProduct.price / 100).toFixed(2)}</p>
            </div>

            <p className="text-[#5D5550] text-lg leading-relaxed">
              {featuredProduct.description}
            </p>

            <div className="space-y-4 pt-4 border-t border-[#E6DCCD] mt-8">
              <div className="flex flex-wrap gap-2">
                {/* Safe check for ingredients array existence */}
                {featuredProduct.ingredients && featuredProduct.ingredients.slice(0, 4).map((ing: string) => (
                  <span key={ing} className="px-3 py-1 bg-[#E6DCCD] text-[#5D5550] text-xs uppercase tracking-wide">{ing}</span>
                ))}
                <span className="px-3 py-1 bg-[#E6DCCD] text-[#5D5550] text-xs uppercase tracking-wide">+ Love</span>
              </div>
            </div>

            <div className="pt-8">
              <button
                disabled={featuredProduct.stock_level === 0}
                className="w-full md:w-auto px-12 py-4 bg-[#C68E59] text-white uppercase tracking-widest text-sm hover:bg-[#2C2520] transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium shadow-lg shadow-[#C68E59]/20"
              >
                {featuredProduct.stock_level === 0 ? "Join Waitlist" : "Order for Friday Pickup"}
              </button>
              <p className="mt-4 text-[#8C847E] text-xs uppercase tracking-wider text-center md:text-left">
                Limited Quantities &bull; {featuredProduct.stock_level} Remaining
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* More Treats Grid (Secondary) */}
      <section className="bg-[#E6DCCD]/30 py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-baseline mb-12">
            <h2 className="font-serif text-3xl text-[#2C2520]">Also From The Oven</h2>
            <span className="text-[#8C847E] text-xs tracking-widest uppercase mt-2 md:mt-0">Perfect for sharing (or not)</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {secondaryProducts.map((product) => (
              <div key={product.id} className="group bg-[#F9F5F1] p-6 hover:shadow-xl hover:shadow-[#C68E59]/5 transition-all duration-300 border border-transparent hover:border-[#E6DCCD]">
                <div className="aspect-square relative overflow-hidden bg-[#E6DCCD] mb-6 rounded-sm">
                  <Image
                    src={product.image_url}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="space-y-2">
                  <h3 className="font-serif text-xl text-[#2C2520] group-hover:text-[#C68E59] transition-colors">{product.name}</h3>
                  <p className="text-[#8C847E] text-sm leading-relaxed line-clamp-2">{product.description}</p>
                  <div className="flex justify-between items-center pt-4 border-t border-[#E6DCCD]/50 mt-4">
                    <span className="font-serif text-lg text-[#2C2520]">${(product.price / 100).toFixed(2)}</span>
                    <button className="text-xs uppercase tracking-widest font-medium text-[#C68E59] hover:text-[#2C2520] transition-colors">Add +</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
