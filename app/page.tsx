"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Star, ShieldCheck, Truck, RefreshCw, Sparkles, ChevronRight, Heart, ShoppingCart } from 'lucide-react';
import { Reveal } from "@/components/Reveal";
import { fadeInUp, staggerContainer, scaleIn, slideInLeft, slideInRight } from "@/lib/motion";
type APP_NAME = any;
const APP_NAME: any = [];
type APP_TAGLINE = any;
const APP_TAGLINE: any = [];
type ProductType = any;
const ProductType: any = [];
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
  { id: "cat4", label: "Wellness", image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/82b37ed0870d489cba1ec60f4165cf3a.jpg", count: "60+ items" },
];

const STATS = [
  { id: "s1", value: "50K+", label: "Happy Customers" },
  { id: "s2", value: "1,200+", label: "Products Listed" },
  { id: "s3", value: "4.9★", label: "Average Rating" },
  { id: "s4", value: "48hr", label: "Avg. Delivery" },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function ProductCard({ product }: { product: ProductType }) {
  const [wished, setWished] = useState(false);

  const imgSrc = product.image_url ?? `/images/product-${product.id}.jpg`;

  return (
    <motion.div
      variants={scaleIn}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="group relative flex flex-col rounded-2xl border border-black/5 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.10)] overflow-hidden"
    >
      <div className="relative aspect-square overflow-hidden bg-[var(--surface-muted)]">
        <img
          src={imgSrc}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src = "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/67e2fcdb1e8c45ec80d51ff1914c81bd.jpg";
          }}
        />
        <button
          onClick={() => setWished((w) => !w)}
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
          className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm shadow-sm transition-all duration-200 hover:scale-110"
        >
          <Heart
            size={15}
            className={wished ? "fill-red-500 text-red-500" : "text-gray-400"}
          />
        </button>
        {product.is_featured && (
          <span className="absolute top-3 left-3 rounded-full bg-[var(--accent)] px-2.5 py-0.5 text-[11px] font-semibold text-black">
            Featured
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="text-xs font-medium uppercase tracking-wider text-[var(--muted-fg)]">
          {product.category}
        </p>
        <h3 className="text-sm font-semibold text-[var(--fg)] leading-snug line-clamp-2">
          {product.name}
        </h3>
        {product.description && (
          <p className="text-xs text-[var(--muted-fg)] line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        )}
        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="text-base font-bold text-[var(--fg)]">
            ${Number(product.price).toFixed(2)}
          </span>
          <button className="flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-3 py-1.5 text-xs font-semibold text-black transition-all duration-200 hover:brightness-110 active:scale-95">
            <ShoppingCart size={12} />
            Add
          </button>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function HomePage() {
  const [products, setProducts] = useState<ProductType[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [activeCategory, setActiveCategory] = useState<string>("All");

  useEffect(() => {
    const supabase = createClient();
    supabase
      .from("products")
      .select("*")
      .order("is_featured", { ascending: false })
      .then(({ data }) => {
        if (data) setProducts(data as ProductType[]);
        setLoadingProducts(false);
      });
  }, []);

  const derivedCategories = useMemo(
    () => ["All", ...Array.from(new Set(products.map((p) => p.category)))],
    [products]
  );

  const filteredProducts = useMemo(
    () =>
      activeCategory === "All"
        ? products
        : products.filter((p) => p.category === activeCategory),
    [products, activeCategory]
  );

  return (
    <main className="flex flex-col overflow-x-hidden">
      {/* ── Hero ── */}
      <Reveal>
        <section className="relative min-h-[92vh] flex items-center bg-[var(--bg)] overflow-hidden">
          {/* Mesh glow */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10"
            style={{
              background:
                "radial-gradient(ellipse 70% 60% at 60% 40%, color-mix(in srgb, var(--accent) 18%, transparent), transparent 70%)",
            }}
          />
          <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-12 px-6 py-24 md:grid-cols-2 md:items-center md:py-32 lg:px-12">
            {/* Left copy */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="flex flex-col gap-6"
            >
              <motion.span
                variants={fadeInUp}
                className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--accent-dark)]"
              >
                <Sparkles size={12} />
                New arrivals every week
              </motion.span>

              <motion.h1
                variants={fadeInUp}
                className="text-5xl font-extrabold leading-[1.08] tracking-tight text-[var(--fg)] text-balance md:text-6xl lg:text-7xl"
              >
                Bold products.
                <br />
                <span className="text-[var(--accent-dark)]">Fair prices.</span>
                <br />
                Delivered fast.
              </motion.h1>

              <motion.p
                variants={fadeInUp}
                className="max-w-md text-lg leading-relaxed text-[var(--muted-fg)]"
              >
                {APP_NAME} curates the best in tech, home, style, and wellness so you never have to settle for less. Shop with confidence.
              </motion.p>

              <motion.div variants={fadeInUp} className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/signup"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-7 py-3.5 text-sm font-bold text-black shadow-[0_4px_20px_rgba(0,0,0,0.12)] transition-all duration-200 hover:brightness-110 hover:shadow-[0_6px_28px_rgba(0,0,0,0.18)] active:scale-95"
                >
                  Start Shopping
                  <ArrowRight size={16} />
                </Link>
                <Link
                  href="/login"
                  className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-7 py-3.5 text-sm font-semibold text-[var(--fg)] shadow-sm transition-all duration-200 hover:border-black/20 hover:shadow-md active:scale-95"
                >
                  Sign In
                </Link>
              </motion.div>

              {/* Mini stats */}
              <motion.div variants={fadeInUp} className="flex flex-wrap gap-6 pt-4">
                {STATS.slice(0, 3).map((s) => (
                  <div key={s.id} className="flex flex-col">
                    <span className="text-2xl font-extrabold text-[var(--fg)]">{s.value}</span>
                    <span className="text-xs text-[var(--muted-fg)]">{s.label}</span>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right image collage */}
            <motion.div
              variants={slideInRight}
              initial="hidden"
              animate="visible"
              className="relative hidden md:flex items-center justify-center"
            >
              <div className="relative h-[520px] w-full max-w-[480px]">
                <img
                  src="https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/38a54b024d9a48f998a9cc917c5cd1ea.png"
                  alt="NovaDrop product collection"
                  className="absolute inset-0 h-full w-full rounded-3xl object-cover shadow-[0_20px_60px_rgba(0,0,0,0.15)]"
                />
                {/* Floating badge */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -bottom-5 -left-6 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.12)]"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent)]">
                    <Truck size={16} className="text-black" />
                  </span>
                  <div>
                    <p className="text-xs font-bold text-[var(--fg)]">Free Shipping</p>
                    <p className="text-[11px] text-[var(--muted-fg)]">Orders over $50</p>
                  </div>
                </motion.div>
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                  className="absolute -top-4 -right-4 flex items-center gap-2 rounded-2xl bg-white px-4 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.12)]"
                >
                  <Star size={14} className="fill-yellow-400 text-yellow-400" />
                  <p className="text-xs font-bold text-[var(--fg)]">4.9 / 5 rating</p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>
      </Reveal>

      {/* ── Value Props ── */}
      <Reveal>
        <section className="bg-[var(--surface-muted)] py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-12">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
            >
              {VALUE_PROPS.map((vp) => (
                <motion.div
                  key={vp.id}
                  variants={fadeInUp}
                  className="flex flex-col gap-3 rounded-2xl border border-black/5 bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_4px_16px_-4px_rgba(0,0,0,0.08)]"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent)]/15">
                    <vp.icon size={20} className="text-[var(--accent-dark)]" />
                  </span>
                  <h3 className="text-sm font-bold text-[var(--fg)]">{vp.title}</h3>
                  <p className="text-xs leading-relaxed text-[var(--muted-fg)]">{vp.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      </Reveal>

      {/* ── Featured Products ── */}
      <Reveal>
        <section id="features" className="bg-[var(--bg)] py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-12">
            <div className="mb-10 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-[var(--accent-dark)]">
                  Handpicked for you
                </p>
                <h2 className="text-3xl font-extrabold tracking-tight text-[var(--fg)] md:text-4xl">
                  Featured Products
                </h2>
              </div>
              <Link
                href="/signup"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-dark)] hover:underline"
              >
                View all products <ChevronRight size={15} />
              </Link>
            </div>

            {/* Category filter */}
            {!loadingProducts && derivedCategories.length > 1 && (
              <div className="mb-8 flex flex-wrap gap-2">
                {derivedCategories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-all duration-200 ${
                      activeCategory === cat
                        ? "border-[var(--accent)] bg-[var(--accent)] text-black"
                        : "border-black/10 bg-white text-[var(--muted-fg)] hover:border-black/20"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}

            {loadingProducts ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div
                    key={i}
                    className="aspect-[3/4] animate-pulse rounded-2xl bg-black/5"
                  />
                ))}
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="flex flex-col items-center gap-4 py-20 text-center">
                <Sparkles size={32} className="text-[var(--muted-fg)]" />
                <p className="text-[var(--muted-fg)]">No products found in this category yet.</p>
              </div>
            ) : (
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
              >
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </motion.div>
            )}
          </div>
        </section>
      </Reveal>

      {/* ── Category Showcase ── */}
      <Reveal>
        <section id="about" className="bg-[var(--surface-muted)] py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-12">
            <div className="mb-10 text-center">
              <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-[var(--accent-dark)]">
                Browse by category
              </p>
              <h2 className="text-3xl font-extrabold tracking-tight text-[var(--fg)] md:text-4xl">
                Shop Every Corner of Your Life
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-[var(--muted-fg)]">
                From the latest gadgets to everyday home essentials, {APP_NAME} has something for every lifestyle and budget.
              </p>
            </div>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="grid grid-cols-2 gap-4 lg:grid-cols-4"
            >
              {CATEGORIES.map((cat, i) => (
                <motion.div
                  key={cat.id}
                  variants={scaleIn}
                  whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
                  className={`relative overflow-hidden rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.10)] cursor-pointer ${
                    i === 0 ? "col-span-2 row-span-1 aspect-[2/1]" : "aspect-square"
                  }`}
                >
                  <img
                    src={cat.image}
                    alt={cat.label}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <p className="text-lg font-extrabold text-white">{cat.label}</p>
                    <p className="text-xs text-white/70">{cat.count}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      </Reveal>

      {/* ── Social Proof / Testimonials ── */}
      <Reveal>
        <section className="bg-[var(--bg)] py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-12">
            <div className="mb-12 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-[var(--accent-dark)]">
                  Real customers, real results
                </p>
                <h2 className="text-3xl font-extrabold tracking-tight text-[var(--fg)] md:text-4xl">
                  People Love NovaDrop
                </h2>
              </div>
              <div className="flex items-center gap-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={18} className="fill-yellow-400 text-yellow-400" />
                ))}
                <span className="ml-1 text-sm font-semibold text-[var(--fg)]">4.9 from 3,200+ reviews</span>
              </div>
            </div>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="grid grid-cols-1 gap-6 md:grid-cols-3"
            >
              {TESTIMONIALS.map((t, i) => (
                <motion.div
                  key={t.id}
                  variants={fadeInUp}
                  className={`flex flex-col gap-4 rounded-2xl border border-black/5 bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.10)] ${
                    i === 1 ? "md:-mt-4 md:mb-4" : ""
                  }`}
                >
                  <div className="flex gap-1">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} size={13} className="fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed text-[var(--fg)]">"{t.text}"</p>
                  <div className="mt-auto flex items-center gap-3 pt-2 border-t border-black/5">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="h-9 w-9 rounded-full object-cover ring-2 ring-[var(--accent)]/30"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src = "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/45b79bcc4fea44478cc66236295680a1.jpg";
                      }}
                    />
                    <div>
                      <p className="text-xs font-bold text-[var(--fg)]">{t.name}</p>
                      <p className="text-[11px] text-[var(--muted-fg)]">{t.location}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      </Reveal>

      {/* ── Stats Banner ── */}
      <Reveal>
        <section className="bg-[var(--accent)] py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-12">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="grid grid-cols-2 gap-8 md:grid-cols-4"
            >
              {STATS.map((s) => (
                <motion.div
                  key={s.id}
                  variants={fadeInUp}
                  className="flex flex-col items-center gap-1 text-center"
                >
                  <span className="text-4xl font-extrabold tracking-tight text-black">{s.value}</span>
                  <span className="text-sm font-medium text-black/70">{s.label}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      </Reveal>

      {/* ── CTA ── */}
      <Reveal>
        <section id="contact" className="bg-[var(--bg)] py-28">
          <div className="mx-auto max-w-3xl px-6 text-center lg:px-12">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="flex flex-col items-center gap-6"
            >
              <motion.span
                variants={fadeInUp}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--accent-dark)]"
              >
                <Sparkles size={12} />
                Join 50,000+ shoppers
              </motion.span>
              <motion.h2
                variants={fadeInUp}
                className="text-4xl font-extrabold tracking-tight text-[var(--fg)] text-balance md:text-5xl"
              >
                Ready to discover your next favorite thing?
              </motion.h2>
              <motion.p
                variants={fadeInUp}
                className="max-w-lg text-base leading-relaxed text-[var(--muted-fg)]"
              >
                Create a free account in seconds and unlock exclusive deals, early access to new drops, and a checkout experience that actually feels good.
              </motion.p>
              <motion.div variants={fadeInUp} className="flex flex-wrap justify-center gap-3 pt-2">
                <Link
                  href="/signup"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-8 py-4 text-sm font-bold text-black shadow-[0_4px_20px_rgba(0,0,0,0.12)] transition-all duration-200 hover:brightness-110 hover:shadow-[0_6px_28px_rgba(0,0,0,0.18)] active:scale-95"
                >
                  Create Free Account
                  <ArrowRight size={16} />
                </Link>
                <Link
                  href="/login"
                  className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-8 py-4 text-sm font-semibold text-[var(--fg)] shadow-sm transition-all duration-200 hover:border-black/20 hover:shadow-md active:scale-95"
                >
                  Already have an account?
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </Reveal>
    </main>
  );
}