"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Star, ShieldCheck, Truck, RefreshCw, Sparkles, ChevronRight, Heart, ShoppingCart } from 'lucide-react';
import { Reveal } from "@/components/Reveal";
import { fadeInUp, staggerContainer, scaleIn, slideInRight } from "@/lib/motion";
import { createClient } from "@/lib/supabase/client";

// ─── Inline static data ───────────────────────────────────────────────────────

const VALUE_PROPS = [
  {
    id: "vp1",
    icon: Truck,
    title: "Free Shipping Over $50",
    desc: "Every order above $50 ships free, anywhere in the continental US. No hidden fees, ever.",
  },
  {
    id: "vp2",
    icon: ShieldCheck,
    title: "Secure Checkout",
    desc: "256-bit SSL encryption and PCI-compliant payment processing keep your data safe.",
  },
  {
    id: "vp3",
    icon: RefreshCw,
    title: "30-Day Returns",
    desc: "Not happy? Return any item within 30 days for a full refund, no questions asked.",
  },
  {
    id: "vp4",
    icon: Sparkles,
    title: "Curated Quality",
    desc: "Every product is hand-picked by our team for durability, design, and real-world value.",
  },
];

const TESTIMONIALS = [
  {
    id: "t1",
    name: "Priya M.",
    location: "Austin, TX",
    rating: 5,
    text: "NovaDrop is the only store I trust for everyday essentials. The quality is consistently great and shipping is always faster than expected.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Priya%20M.",
  },
  {
    id: "t2",
    name: "Jordan K.",
    location: "Brooklyn, NY",
    rating: 5,
    text: "I've ordered four times now and every single experience has been flawless. The packaging alone feels premium.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jordan%20K.",
  },
  {
    id: "t3",
    name: "Sam T.",
    location: "Portland, OR",
    rating: 5,
    text: "Finally a shop that doesn't overpromise. What you see is exactly what you get, and it's always worth it.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sam%20T.",
  },
];

const CATEGORIES = [
  { id: "cat1", label: "Tech", image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/6358b5818bad43818ad6fe617249fe58.jpg", count: "120+ items" },
  { id: "cat2", label: "Home", image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/5d0a07b3b18640829ff729be819c6dd3.jpg", count: "85+ items" },
  { id: "cat3", label: "Style", image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/c9a4d8608f824f38b17000ad0ad3c1bb.jpg", count: "200+ items" },
  { id: "cat4", label: "Wellness", image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6.jpg", count: "60+ items" },
];

const FEATURED_PRODUCTS = [
  {
    id: "p1",
    name: "Wireless Noise-Cancelling Headphones",
    price: 89.99,
    originalPrice: 129.99,
    category: "Tech",
    rating: 4.8,
    reviews: 342,
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/6358b5818bad43818ad6fe617249fe58.jpg",
    badge: "Best Seller",
  },
  {
    id: "p2",
    name: "Minimalist Leather Wallet",
    price: 34.99,
    originalPrice: null,
    category: "Style",
    rating: 4.9,
    reviews: 218,
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/c9a4d8608f824f38b17000ad0ad3c1bb.jpg",
    badge: "New",
  },
  {
    id: "p3",
    name: "Ceramic Pour-Over Coffee Set",
    price: 54.99,
    originalPrice: 74.99,
    category: "Home",
    rating: 4.7,
    reviews: 189,
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/5d0a07b3b18640829ff729be819c6dd3.jpg",
    badge: "Sale",
  },
  {
    id: "p4",
    name: "Bamboo Yoga Mat",
    price: 44.99,
    originalPrice: null,
    category: "Wellness",
    rating: 4.6,
    reviews: 97,
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6.jpg",
    badge: null,
  },
];

// ─── Product Card ─────────────────────────────────────────────────────────────

function ProductCard({ product }: { product: typeof FEATURED_PRODUCTS[0] }) {
  const [wished, setWished] = useState(false);
  const [adding, setAdding] = useState(false);

  const handleAddToCart = async () => {
    setAdding(true);
    try {
      const supabase = createClient();
      if (supabase) {
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          await supabase.from("cart_items").upsert({
            user_id: user.id,
            product_id: product.id,
            quantity: 1,
          });
        }
      }
    } catch {
      // silently ignore — guest users or missing env vars
    } finally {
      setTimeout(() => setAdding(false), 800);
    }
  };

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  return (
    <motion.div
      variants={fadeInUp}
      className="group relative bg-[var(--card)] rounded-2xl overflow-hidden border border-[var(--border)] hover:border-[var(--primary)]/40 transition-all duration-300 hover:shadow-[0_8px_32px_rgba(233,69,96,0.15)]"
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-square bg-[var(--background)]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(e) => {
            (e.target as HTMLImageElement).src = `https://placehold.co/400x400/1A1A2E/E94560?text=${encodeURIComponent(product.name)}`;
          }}
        />
        {product.badge && (
          <span className={`absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full ${
            product.badge === "Sale" ? "bg-[var(--primary)] text-white" :
            product.badge === "New" ? "bg-[var(--accent)] text-white" :
            "bg-[var(--foreground)] text-[var(--background)]"
          }`}>
            {product.badge}
          </span>
        )}
        {discount && (
          <span className="absolute top-3 right-10 text-xs font-semibold px-2 py-1 rounded-full bg-green-600 text-white">
            -{discount}%
          </span>
        )}
        <button
          onClick={() => setWished((w) => !w)}
          className="absolute top-3 right-3 p-1.5 rounded-full bg-[var(--background)]/80 backdrop-blur-sm border border-[var(--border)] transition-all duration-200 hover:border-[var(--primary)]/60"
          aria-label="Toggle wishlist"
        >
          <Heart
            size={16}
            className={wished ? "fill-[var(--primary)] text-[var(--primary)]" : "text-[var(--muted-foreground)]"}
          />
        </button>
      </div>

      {/* Info */}
      <div className="p-4">
        <p className="text-xs text-[var(--muted-foreground)] mb-1">{product.category}</p>
        <h3 className="font-semibold text-sm text-[var(--foreground)] mb-2 line-clamp-2 leading-snug">
          {product.name}
        </h3>
        <div className="flex items-center gap-1 mb-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              size={12}
              className={i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-[var(--border)]"}
            />
          ))}
          <span className="text-xs text-[var(--muted-foreground)] ml-1">({product.reviews ?? 0})</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-[var(--foreground)]">
              ${(product.price ?? 0).toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-[var(--muted-foreground)] line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
          <button
            onClick={handleAddToCart}
            disabled={adding}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--primary)] text-white text-xs font-semibold hover:bg-[var(--primary)]/90 disabled:opacity-60 transition-all duration-200"
          >
            <ShoppingCart size={13} />
            {adding ? "Adding…" : "Add"}
          </button>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Newsletter form ──────────────────────────────────────────────────────────

function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    // Simulate async submission
    await new Promise((r) => setTimeout(r, 900));
    setStatus("success");
    setEmail("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your email"
        required
        className="flex-1 px-4 py-3 rounded-xl bg-[var(--card)] border border-[var(--border)] text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none focus:border-[var(--primary)] transition-colors"
      />
      <button
        type="submit"
        disabled={status === "loading" || status === "success"}
        className="px-6 py-3 rounded-xl bg-[var(--primary)] text-white font-semibold hover:bg-[var(--primary)]/90 disabled:opacity-60 transition-all duration-200 whitespace-nowrap"
      >
        {status === "loading" ? "Subscribing…" : status === "success" ? "Subscribed! ✓" : "Get 10% Off"}
      </button>
    </form>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts = useMemo(() => {
    if (activeCategory === "All") return FEATURED_PRODUCTS;
    return FEATURED_PRODUCTS.filter((p) => (p.category ?? "") === activeCategory);
  }, [activeCategory]);

  const categories = useMemo(() => {
    const unique = Array.from(new Set((FEATURED_PRODUCTS ?? []).map((p) => p.category ?? "")));
    return ["All", ...unique];
  }, []);

  return (
    <div className="min-h-screen">
      {/* ── Hero ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[var(--background)]">
        {/* Background gradient */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[var(--primary)]/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[var(--accent)]/8 rounded-full blur-[100px]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="text-center lg:text-left"
            >
              <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--primary)]/10 border border-[var(--primary)]/20 text-[var(--primary)] text-sm font-medium mb-6">
                <Sparkles size={14} />
                New Season Drop — Up to 40% Off
              </motion.div>

              <motion.h1 variants={fadeInUp} className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tight mb-6">
                Bold Products.
                <br />
                <span className="text-[var(--primary)]">Fair Prices.</span>
                <br />
                Delivered Fast.
              </motion.h1>

              <motion.p variants={fadeInUp} className="text-lg text-[var(--muted-foreground)] mb-8 max-w-lg mx-auto lg:mx-0 leading-relaxed">
                Discover premium fashion, cutting-edge gadgets, and everyday essentials — curated for people who value quality without compromise.
              </motion.p>

              <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link
                  href="#featured-products"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector("#featured-products")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-[var(--primary)] text-white font-bold text-lg hover:bg-[var(--primary)]/90 hover:scale-105 transition-all duration-200 shadow-[0_4px_24px_rgba(233,69,96,0.4)]"
                >
                  Shop Now <ArrowRight size={20} />
                </Link>
                <Link
                  href="/signup"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-transparent border-2 border-[var(--border)] text-[var(--foreground)] font-bold text-lg hover:border-[var(--primary)]/60 hover:bg-[var(--card)] transition-all duration-200"
                >
                  Join Free
                </Link>
              </motion.div>

              <motion.div variants={fadeInUp} className="mt-10 flex items-center gap-6 justify-center lg:justify-start">
                <div className="flex -space-x-2">
                  {["A", "B", "C", "D"].map((l) => (
                    <div key={l} className="w-8 h-8 rounded-full bg-[var(--primary)]/20 border-2 border-[var(--background)] flex items-center justify-center text-xs font-bold text-[var(--primary)]">{l}</div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-xs text-[var(--muted-foreground)] mt-0.5">Trusted by 12,000+ shoppers</p>
                </div>
              </motion.div>
            </motion.div>

            {/* Right — hero image grid */}
            <motion.div
              variants={slideInRight}
              initial="hidden"
              animate="visible"
              className="hidden lg:grid grid-cols-2 gap-4"
            >
              {(FEATURED_PRODUCTS ?? []).map((p, i) => (
                <motion.div
                  key={p.id}
                  className={`relative rounded-2xl overflow-hidden ${
                    i === 0 ? "row-span-2" : ""
                  }`}
                  style={{ aspectRatio: i === 0 ? "3/4" : "1/1" }}
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.3 }}
                >
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = `https://placehold.co/400x400/1A1A2E/E94560?text=${encodeURIComponent(p.name)}`;
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)]/60 to-transparent" />
                  <div className="absolute bottom-3 left-3">
                    <p className="text-white text-xs font-semibold">{p.name}</p>
                    <p className="text-[var(--primary)] text-sm font-bold">${(p.price ?? 0).toFixed(2)}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
        >
          <ChevronRight size={24} className="rotate-90 text-[var(--muted-foreground)]" />
        </motion.div>
      </section>

      {/* ── Value Props ── */}
      <section className="py-16 bg-[var(--card)] border-y border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {(VALUE_PROPS ?? []).map((vp) => (
              <motion.div key={vp.id} variants={fadeInUp} className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-[var(--primary)]/10 flex items-center justify-center">
                  <vp.icon size={22} className="text-[var(--primary)]" />
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--foreground)] mb-1">{vp.title}</h3>
                  <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">{vp.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Featured Products ── */}
      <section id="featured-products" className="py-20 bg-[var(--background)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-12">
            <h2 className="text-4xl font-extrabold mb-3">
              Featured <span className="text-[var(--primary)]">Products</span>
            </h2>
            <p className="text-[var(--muted-foreground)] max-w-xl mx-auto">
              Hand-picked by our team for quality, design, and value.
            </p>
          </Reveal>

          {/* Category filter */}
          <div className="flex flex-wrap gap-2 justify-center mb-10">
            {(categories ?? []).map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeCategory === cat
                    ? "bg-[var(--primary)] text-white shadow-[0_2px_12px_rgba(233,69,96,0.4)]"
                    : "bg-[var(--card)] text-[var(--muted-foreground)] border border-[var(--border)] hover:border-[var(--primary)]/40"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {(filteredProducts ?? []).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </motion.div>

          <Reveal className="text-center mt-12">
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl border-2 border-[var(--primary)] text-[var(--primary)] font-bold hover:bg-[var(--primary)] hover:text-white transition-all duration-200"
            >
              View All Products <ArrowRight size={18} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ── Categories ── */}
      <section id="categories" className="py-20 bg-[var(--card)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-12">
            <h2 className="text-4xl font-extrabold mb-3">
              Shop by <span className="text-[var(--primary)]">Category</span>
            </h2>
            <p className="text-[var(--muted-foreground)] max-w-xl mx-auto">
              Find exactly what you're looking for.
            </p>
          </Reveal>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {(CATEGORIES ?? []).map((cat) => (
              <motion.div
                key={cat.id}
                variants={scaleIn}
                whileHover={{ scale: 1.03 }}
                className="relative rounded-2xl overflow-hidden cursor-pointer group aspect-square"
              >
                <img
                  src={cat.image}
                  alt={cat.label}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `https://placehold.co/400x400/1A1A2E/E94560?text=${encodeURIComponent(cat.label)}`;
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)]/80 via-[var(--background)]/20 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <h3 className="text-xl font-bold text-white">{cat.label}</h3>
                  <p className="text-sm text-[var(--muted-foreground)]">{cat.count ?? ""}</p>
                </div>
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <div className="w-8 h-8 rounded-full bg-[var(--primary)] flex items-center justify-center">
                    <ArrowRight size={14} className="text-white" />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-20 bg-[var(--background)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-12">
            <h2 className="text-4xl font-extrabold mb-3">
              What Our <span className="text-[var(--primary)]">Customers</span> Say
            </h2>
          </Reveal>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {(TESTIMONIALS ?? []).map((t) => (
              <motion.div
                key={t.id}
                variants={fadeInUp}
                className="bg-[var(--card)] rounded-2xl p-6 border border-[var(--border)] hover:border-[var(--primary)]/30 transition-all duration-300"
              >
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: t.rating ?? 5 }).map((_, i) => (
                    <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-[var(--muted-foreground)] text-sm leading-relaxed mb-4">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-10 h-10 rounded-full bg-[var(--border)]"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = "none";
                    }}
                  />
                  <div>
                    <p className="font-semibold text-sm text-[var(--foreground)]">{t.name}</p>
                    <p className="text-xs text-[var(--muted-foreground)]">{t.location ?? ""}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Newsletter CTA ── */}
      <section id="newsletter-cta" className="py-20 bg-[var(--card)] border-y border-[var(--border)]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--primary)]/10 border border-[var(--primary)]/20 text-[var(--primary)] text-sm font-medium mb-6">
              <Sparkles size={14} /> Exclusive Deals
            </div>
            <h2 className="text-4xl font-extrabold mb-4">
              Get <span className="text-[var(--primary)]">10% Off</span> Your First Order
            </h2>
            <p className="text-[var(--muted-foreground)] mb-8 text-lg">
              Subscribe to our newsletter and be the first to know about new drops, exclusive deals, and style tips.
            </p>
            <NewsletterForm />
            <p className="text-xs text-[var(--muted-foreground)] mt-4">No spam, ever. Unsubscribe anytime.</p>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
