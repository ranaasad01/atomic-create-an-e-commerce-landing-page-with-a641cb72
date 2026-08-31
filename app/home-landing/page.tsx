"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingCart, Star, ArrowRight, Truck, Shield, RefreshCw, Zap, ChevronRight, Heart } from 'lucide-react';
type APP_NAME = any;
const APP_NAME: any = [];
type APP_TAGLINE = any;
const APP_TAGLINE: any = [];
import { fadeInUp, staggerContainer, scaleIn, slideInLeft, slideInRight } from "@/lib/motion";
import { Reveal } from "@/components/Reveal";
import { createClient } from "@/lib/supabase/client";

interface Product {
  id: string;
  created_at: string;
  name: string;
  description: string | null;
  price: string;
  category: string;
  image_url: string | null;
  is_featured: boolean;
  stock: number;
}

const PERKS = [
  {
    icon: Truck,
    title: "Free Shipping",
    desc: "On all orders over $50. No hidden fees, ever.",
  },
  {
    icon: Shield,
    title: "Secure Checkout",
    desc: "256-bit SSL encryption on every transaction.",
  },
  {
    icon: RefreshCw,
    title: "30-Day Returns",
    desc: "Not happy? Send it back, no questions asked.",
  },
  {
    icon: Zap,
    title: "Fast Delivery",
    desc: "Most orders arrive within 2 business days.",
  },
];

const TESTIMONIALS = [
  {
    id: "t1",
    name: "Priya M.",
    role: "Verified Buyer",
    quote:
      "NovaDrop has completely changed how I shop online. The quality is unreal for the price.",
    rating: 5,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Priya%20M.",
  },
  {
    id: "t2",
    name: "James K.",
    role: "Verified Buyer",
    quote:
      "Ordered on Monday, arrived Wednesday. Packaging was immaculate and the product is exactly as described.",
    rating: 5,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=James%20K.",
  },
  {
    id: "t3",
    name: "Sofia R.",
    role: "Verified Buyer",
    quote:
      "Finally a store that delivers on its promises. Bold products, fair prices — they mean it.",
    rating: 5,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sofia%20R.",
  },
];

const STATS = [
  { value: "50K+", label: "Happy Customers" },
  { value: "1,200+", label: "Products Listed" },
  { value: "4.9", label: "Average Rating" },
  { value: "98%", label: "On-Time Delivery" },
];

export default function HomeLandingPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");
  const [wishlist, setWishlist] = useState<Set<string>>(new Set());

  useEffect(() => {
    async function fetchProducts() {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .order("is_featured", { ascending: false })
        .limit(12);
      if (!error && data) {
        setProducts(data as Product[]);
      }
      setLoading(false);
    }
    fetchProducts();
  }, []);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(products.map((p) => p.category)))],
    [products]
  );

  const filtered = useMemo(
    () =>
      activeCategory === "All"
        ? products
        : products.filter((p) => p.category === activeCategory),
    [products, activeCategory]
  );

  const featured = useMemo(() => products.filter((p) => p.is_featured).slice(0, 3), [products]);

  function toggleWishlist(id: string) {
    setWishlist((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      {/* ── HERO ── */}
      <Reveal>
        <section className="relative overflow-hidden bg-[var(--brand-hero-bg)] pt-24 pb-20 md:pt-32 md:pb-28">
          {/* Mesh glow */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <div className="h-[600px] w-[600px] rounded-full bg-[var(--accent)] opacity-10 blur-[120px]" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              {/* Left copy */}
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="flex flex-col gap-6"
              >
                <motion.span
                  variants={fadeInUp}
                  className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--accent)]"
                >
                  <Zap size={12} />
                  New drops every week
                </motion.span>

                <motion.h1
                  variants={fadeInUp}
                  className="text-5xl font-extrabold leading-[1.08] tracking-tight text-[var(--foreground)] md:text-6xl lg:text-7xl text-balance"
                >
                  {APP_NAME}
                  <span className="block text-[var(--accent)]">drops different.</span>
                </motion.h1>

                <motion.p
                  variants={fadeInUp}
                  className="max-w-md text-lg leading-relaxed text-[var(--muted-foreground)]"
                >
                  {APP_TAGLINE} Discover curated products that punch above their price tag.
                </motion.p>

                <motion.div variants={fadeInUp} className="flex flex-wrap gap-3">
                  <Link
                    href="/signup"
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-7 py-3.5 text-sm font-bold text-black shadow-[0_4px_24px_-4px_var(--accent)] transition-all duration-300 hover:brightness-110 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  >
                    Shop Now <ArrowRight size={16} />
                  </Link>
                  <Link
                    href="/login"
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-transparent px-7 py-3.5 text-sm font-semibold text-[var(--foreground)] transition-all duration-300 hover:bg-[var(--card)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  >
                    Sign In
                  </Link>
                </motion.div>

                {/* Mini stats */}
                <motion.div variants={fadeInUp} className="flex flex-wrap gap-6 pt-2">
                  {STATS.slice(0, 3).map((s) => (
                    <div key={s.label}>
                      <p className="text-2xl font-extrabold text-[var(--foreground)]">{s.value}</p>
                      <p className="text-xs text-[var(--muted-foreground)]">{s.label}</p>
                    </div>
                  ))}
                </motion.div>
              </motion.div>

              {/* Right image collage */}
              <motion.div
                variants={slideInRight}
                initial="hidden"
                animate="visible"
                className="relative hidden lg:flex items-center justify-center"
              >
                <div className="relative h-[480px] w-full">
                  <div className="absolute left-0 top-0 h-72 w-56 overflow-hidden rounded-2xl shadow-[0_8px_40px_-8px_rgba(0,0,0,0.35)]">
                    <img
                      src="https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/a1bd2eb40e194d709d982a33f07cc9ff.png"
                      alt="Featured product"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="absolute right-0 top-12 h-80 w-60 overflow-hidden rounded-2xl shadow-[0_8px_40px_-8px_rgba(0,0,0,0.35)]">
                    <img
                      src="https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/6faf94c8be5e4870b5b7f66a9e1a9a29.jpg"
                      alt="Featured product"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="absolute bottom-0 left-16 h-52 w-48 overflow-hidden rounded-2xl shadow-[0_8px_40px_-8px_rgba(0,0,0,0.35)]">
                    <img
                      src="https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/e149719a6d6c488c996e0e33dd4c5094.jpg"
                      alt="Featured product"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  {/* Accent badge */}
                  <div className="absolute right-4 bottom-8 flex items-center gap-2 rounded-xl border border-[var(--accent)]/30 bg-[var(--card)] px-4 py-2.5 shadow-lg">
                    <Star size={14} className="fill-[var(--accent)] text-[var(--accent)]" />
                    <span className="text-sm font-bold text-[var(--foreground)]">4.9 / 5</span>
                    <span className="text-xs text-[var(--muted-foreground)]">50K reviews</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* ── PERKS BAR ── */}
      <Reveal>
        <section className="border-y border-[var(--border)] bg-[var(--card)]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 divide-x divide-y divide-[var(--border)] md:grid-cols-4 md:divide-y-0">
              {PERKS.map((perk) => (
                <div
                  key={perk.title}
                  className="flex items-start gap-3 px-6 py-6 md:py-8"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent)]/10">
                    <perk.icon size={18} className="text-[var(--accent)]" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[var(--foreground)]">{perk.title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[var(--muted-foreground)]">
                      {perk.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* ── FEATURED PRODUCTS ── */}
      <Reveal>
        <section className="py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                  Hand-picked
                </span>
                <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-[var(--foreground)] md:text-4xl">
                  Featured Drops
                </h2>
              </div>
              <Link
                href="/signup"
                className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--accent)] hover:underline"
              >
                View all <ChevronRight size={14} />
              </Link>
            </div>

            {loading ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-80 animate-pulse rounded-2xl bg-[var(--card)]"
                  />
                ))}
              </div>
            ) : featured.length === 0 ? (
              /* Fallback when DB is empty */
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  {
                    id: "f1",
                    name: "Aero Runner Pro",
                    description: "Lightweight performance sneakers built for daily wear.",
                    price: "89.99",
                    category: "Footwear",
                    image_url: "/images/product-aero-runner-sneakers.jpg",
                    is_featured: true,
                    stock: 24,
                  },
                  {
                    id: "f2",
                    name: "Urban Tote XL",
                    description: "Vegan leather tote with padded laptop sleeve.",
                    price: "64.99",
                    category: "Bags",
                    image_url: "/images/product-urban-tote-bag.jpg",
                    is_featured: true,
                    stock: 15,
                  },
                  {
                    id: "f3",
                    name: "Chrono Slim Watch",
                    description: "Minimalist stainless steel watch, sapphire glass.",
                    price: "129.99",
                    category: "Accessories",
                    image_url: "/images/product-chrono-slim-watch.jpg",
                    is_featured: true,
                    stock: 8,
                  },
                ].map((p) => (
                  <ProductCard
                    key={p.id}
                    product={p as Product}
                    wishlisted={wishlist.has(p.id)}
                    onWishlist={() => toggleWishlist(p.id)}
                  />
                ))}
              </div>
            ) : (
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
              >
                {featured.map((p) => (
                  <motion.div key={p.id} variants={scaleIn}>
                    <ProductCard
                      product={p}
                      wishlisted={wishlist.has(p.id)}
                      onWishlist={() => toggleWishlist(p.id)}
                    />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </div>
        </section>
      </Reveal>

      {/* ── CATEGORY FILTER + ALL PRODUCTS ── */}
      <Reveal>
        <section className="bg-[var(--card)] py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10">
              <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                Browse
              </span>
              <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-[var(--foreground)] md:text-4xl">
                Shop by Category
              </h2>
            </div>

            {/* Category pills */}
            <div className="mb-8 flex flex-wrap gap-2">
              {(loading ? ["All"] : categories).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full border px-5 py-2 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                    activeCategory === cat
                      ? "border-[var(--accent)] bg-[var(--accent)] text-black shadow-[0_2px_12px_-2px_var(--accent)]"
                      : "border-[var(--border)] bg-[var(--background)] text-[var(--muted-foreground)] hover:border-[var(--accent)]/50 hover:text-[var(--foreground)]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {loading ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="h-72 animate-pulse rounded-2xl bg-[var(--background)]" />
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <p className="py-16 text-center text-[var(--muted-foreground)]">
                No products found. Check back soon.
              </p>
            ) : (
              <motion.div
                key={activeCategory}
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
              >
                {filtered.map((p) => (
                  <motion.div key={p.id} variants={fadeInUp}>
                    <ProductCard
                      product={p}
                      wishlisted={wishlist.has(p.id)}
                      onWishlist={() => toggleWishlist(p.id)}
                    />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </div>
        </section>
      </Reveal>

      {/* ── SPLIT PROMO BANNER ── */}
      <Reveal>
        <section className="overflow-hidden bg-[var(--brand-dark)] py-0">
          <div className="mx-auto max-w-7xl">
            <div className="grid lg:grid-cols-2">
              {/* Image side */}
              <div className="relative h-72 lg:h-auto">
                <img
                  src="https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/264e8d1f315a48568b8ecb9a7886b949.webp"
                  alt="NovaDrop seasonal collection"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[var(--brand-dark)] via-transparent to-transparent lg:hidden" />
              </div>
              {/* Copy side */}
              <motion.div
                variants={slideInRight}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex flex-col justify-center gap-6 px-8 py-16 lg:px-16"
              >
                <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--accent)]/40 bg-[var(--accent)]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                  Limited Time
                </span>
                <h2 className="text-4xl font-extrabold leading-tight tracking-tight text-white md:text-5xl text-balance">
                  Up to 40% off
                  <span className="block text-[var(--accent)]">this season.</span>
                </h2>
                <p className="max-w-sm text-base leading-relaxed text-white/70">
                  Our biggest sale of the year. New markdowns added daily across footwear, bags, and accessories.
                </p>
                <Link
                  href="/signup"
                  className="inline-flex w-fit items-center gap-2 rounded-full bg-[var(--accent)] px-8 py-3.5 text-sm font-bold text-black shadow-[0_4px_24px_-4px_var(--accent)] transition-all duration-300 hover:brightness-110 hover:scale-105"
                >
                  Claim Your Deal <ArrowRight size={16} />
                </Link>
              </motion.div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* ── TESTIMONIALS ── */}
      <Reveal>
        <section className="py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 text-center">
              <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                Social Proof
              </span>
              <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-[var(--foreground)] md:text-4xl">
                Loved by thousands
              </h2>
            </div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="grid gap-6 md:grid-cols-3"
            >
              {TESTIMONIALS.map((t, i) => (
                <motion.div
                  key={t.id}
                  variants={fadeInUp}
                  className="flex flex-col gap-4 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.10)]"
                >
                  <div className="flex gap-0.5">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star
                        key={j}
                        size={14}
                        className="fill-[var(--accent)] text-[var(--accent)]"
                      />
                    ))}
                  </div>
                  <p className="flex-1 text-sm leading-relaxed text-[var(--foreground)]">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-3 border-t border-[var(--border)] pt-4">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="h-9 w-9 rounded-full object-cover ring-2 ring-[var(--accent)]/20"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[var(--foreground)]">{t.name}</p>
                      <p className="text-xs text-[var(--muted-foreground)]">{t.role}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      </Reveal>

      {/* ── STATS STRIP ── */}
      <Reveal>
        <section className="border-y border-[var(--border)] bg-[var(--accent)] py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-8 md:grid-cols-4"
            >
              {STATS.map((s) => (
                <motion.div key={s.label} variants={scaleIn} className="text-center">
                  <p className="text-4xl font-extrabold tracking-tight text-black">{s.value}</p>
                  <p className="mt-1 text-sm font-medium text-black/70">{s.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      </Reveal>

      {/* ── CTA ── */}
      <Reveal>
        <section className="py-24 md:py-32">
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              Get started
            </span>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-[var(--foreground)] md:text-5xl text-balance">
              Ready to drop something bold?
            </h2>
            <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-[var(--muted-foreground)]">
              Create your free account and unlock exclusive deals, early access to new drops, and a checkout experience built for speed.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="/signup"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-8 py-4 text-sm font-bold text-black shadow-[0_4px_24px_-4px_var(--accent)] transition-all duration-300 hover:brightness-110 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                Create Free Account <ArrowRight size={16} />
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-8 py-4 text-sm font-semibold text-[var(--foreground)] transition-all duration-300 hover:bg-[var(--card)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                Already have an account?
              </Link>
            </div>
          </div>
        </section>
      </Reveal>
    </main>
  );
}

/* ── PRODUCT CARD ── */
interface ProductCardProps {
  product: Product;
  wishlisted: boolean;
  onWishlist: () => void;
}

function ProductCard({ product, wishlisted, onWishlist }: ProductCardProps) {
  const price = parseFloat(product.price ?? "0");

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--background)] shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.10)] transition-shadow duration-300 hover:shadow-[0_4px_32px_-8px_rgba(0,0,0,0.18)]"
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden bg-[var(--card)]">
        {product.image_url ? (
          <img
            src={product.image_url}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src =
                "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/37356ec254a8430ebac8e9712ed0a43a.jpg";
            }}
          />
        ) : (
          <img
            src="https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/37356ec254a8430ebac8e9712ed0a43a.jpg"
            alt={product.name}
            className="h-full w-full object-cover"
          />
        )}
        {/* Wishlist */}
        <button
          onClick={onWishlist}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--background)]/80 backdrop-blur-sm transition-all duration-200 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          <Heart
            size={14}
            className={
              wishlisted
                ? "fill-red-500 text-red-500"
                : "text-[var(--muted-foreground)]"
            }
          />
        </button>
        {/* Featured badge */}
        {product.is_featured && (
          <span className="absolute left-3 top-3 rounded-full bg-[var(--accent)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-black">
            Featured
          </span>
        )}
        {/* Low stock */}
        {product.stock > 0 && product.stock <= 5 && (
          <span className="absolute bottom-3 left-3 rounded-full bg-red-500/90 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
            Only {product.stock} left
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <span className="text-[10px] font-semibold uppercase tracking-widest text-[var(--accent)]">
          {product.category}
        </span>
        <h3 className="text-sm font-bold leading-snug text-[var(--foreground)]">
          {product.name}
        </h3>
        {product.description && (
          <p className="line-clamp-2 text-xs leading-relaxed text-[var(--muted-foreground)]">
            {product.description}
          </p>
        )}
        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="text-lg font-extrabold text-[var(--foreground)]">
            ${price.toFixed(2)}
          </span>
          <Link
            href="/signup"
            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-bold text-black transition-all duration-200 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <ShoppingCart size={12} />
            Add to Cart
          </Link>
        </div>
      </div>
    </motion.div>
  );
}