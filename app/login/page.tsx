"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, Lock, Eye, EyeOff, ArrowRight, ShoppingBag, Star, Zap } from 'lucide-react';
import { useTranslations } from "next-intl";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { Reveal } from "@/components/Reveal";
import { fadeInUp, staggerContainer, scaleIn, slideInLeft, slideInRight } from "@/lib/motion";
import { cn } from "@/lib/utils";
type APP_NAME = any;
const APP_NAME: any = [];
type APP_TAGLINE = any;
const APP_TAGLINE: any = [];

const HERO_PRODUCTS = [
  { id: "1", name: "Wireless Headphones", price: "$89", image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/74375b2155094c3fa31a2543ed397b99.jpg", rating: 4.9 },
  { id: "2", name: "Minimal Watch", price: "$149", image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/0ec31f31a406490280ec13c8b3fab4b1.png", rating: 4.8 },
  { id: "3", name: "Leather Sneakers", price: "$119", image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/36eee7b217a54302a2e8383dc0140be6.png", rating: 4.7 },
  { id: "4", name: "Smart Backpack", price: "$79", image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/08abfd2428044d75962f0ad54644c92d.png", rating: 4.9 },
];

const TRUST_BADGES = [
  { icon: ShoppingBag, label: "50k+ Orders" },
  { icon: Star, label: "4.9 Rating" },
  { icon: Zap, label: "Fast Delivery" },
];

export default function LoginPage() {
  const t = useTranslations();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string; general?: string }>({});
  const [loading, setLoading] = useState(false);
  const [needsConfirmation, setNeedsConfirmation] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [resendSuccess, setResendSuccess] = useState(false);

  const validate = () => {
    const newErrors: { email?: string; password?: string } = {};
    if (!email.trim()) newErrors.email = t("login.errors.emailRequired");
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) newErrors.email = t("login.errors.emailInvalid");
    if (!password) newErrors.password = t("login.errors.passwordRequired");
    else if (password.length < 6) newErrors.password = t("login.errors.passwordShort");
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setErrors({});
    setNeedsConfirmation(false);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        if (error.message.toLowerCase().includes("email not confirmed")) {
          setNeedsConfirmation(true);
        } else if (error.message.toLowerCase().includes("invalid login credentials")) {
          setErrors({ general: t("login.errors.invalidCredentials") });
        } else {
          setErrors({ general: error.message });
        }
      } else {
        router.push("/");
        router.refresh();
      }
    } catch {
      setErrors({ general: t("login.errors.unexpected") });
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setResendLoading(true);
    try {
      const supabase = createClient();
      await supabase.auth.resend({ type: "signup", email });
      setResendSuccess(true);
    } catch {
      // silently fail
    } finally {
      setResendLoading(false);
    }
  };

  return (
    <main className="min-h-screen grid lg:grid-cols-2">
      {/* Left — Brand Hero Panel */}
      <motion.div
        className="relative hidden lg:flex flex-col justify-between overflow-hidden bg-[var(--brand-dark)] p-12"
        variants={slideInLeft}
        initial="hidden"
        animate="visible"
      >
        {/* Background gradient mesh */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-[var(--accent)]/10 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[var(--accent)]/8 blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-64 w-64 rounded-full bg-[var(--accent)]/5 blur-2xl" />
        </div>

        {/* Brand mark */}
        <div className="relative z-10">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-[var(--accent)] flex items-center justify-center">
              <ShoppingBag className="h-4 w-4 text-black" aria-hidden="true" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">{APP_NAME}</span>
          </div>
        </div>

        {/* Product image collage */}
        <div className="relative z-10 flex-1 flex items-center justify-center py-12">
          <motion.div
            className="relative w-full max-w-sm"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            {/* Main large card */}
            <motion.div
              variants={scaleIn}
              className="relative rounded-2xl overflow-hidden border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
            >
              <img
                src={HERO_PRODUCTS[0].image}
                alt={HERO_PRODUCTS[0].name}
                className="w-full h-56 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-white font-semibold text-sm">{HERO_PRODUCTS[0].name}</p>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-[var(--accent)] font-bold">{HERO_PRODUCTS[0].price}</span>
                  <div className="flex items-center gap-1">
                    <Star className="h-3 w-3 fill-[var(--accent)] text-[var(--accent)]" aria-hidden="true" />
                    <span className="text-white/80 text-xs">{HERO_PRODUCTS[0].rating}</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Floating mini cards */}
            <motion.div
              variants={fadeInUp}
              className="absolute -right-8 top-4 w-32 rounded-xl overflow-hidden border border-white/10 shadow-[0_4px_16px_rgba(0,0,0,0.3)]"
            >
              <img src={HERO_PRODUCTS[1].image} alt={HERO_PRODUCTS[1].name} className="w-full h-20 object-cover" />
              <div className="bg-[var(--brand-dark)] p-2">
                <p className="text-white text-xs font-medium truncate">{HERO_PRODUCTS[1].name}</p>
                <p className="text-[var(--accent)] text-xs font-bold">{HERO_PRODUCTS[1].price}</p>
              </div>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="absolute -left-8 bottom-4 w-32 rounded-xl overflow-hidden border border-white/10 shadow-[0_4px_16px_rgba(0,0,0,0.3)]"
            >
              <img src={HERO_PRODUCTS[2].image} alt={HERO_PRODUCTS[2].name} className="w-full h-20 object-cover" />
              <div className="bg-[var(--brand-dark)] p-2">
                <p className="text-white text-xs font-medium truncate">{HERO_PRODUCTS[2].name}</p>
                <p className="text-[var(--accent)] text-xs font-bold">{HERO_PRODUCTS[2].price}</p>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Tagline + trust badges */}
        <div className="relative z-10">
          <motion.p
            className="text-2xl font-bold tracking-tight text-white leading-snug mb-6"
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.3 }}
          >
            {APP_TAGLINE}
          </motion.p>
          <div className="flex gap-4">
            {TRUST_BADGES.map((badge, i) => (
              <motion.div
                key={badge.label}
                className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5"
                variants={fadeInUp}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.4 + i * 0.08 }}
              >
                <badge.icon className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span className="text-white/80 text-xs font-medium">{badge.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Right — Login Form */}
      <motion.div
        className="flex items-center justify-center px-6 py-16 bg-[hsl(var(--background))]"
        variants={slideInRight}
        initial="hidden"
        animate="visible"
      >
        <div className="w-full max-w-md">
          <Reveal>
            <div className="mb-8">
              {/* Mobile brand mark */}
              <div className="flex items-center gap-2 mb-8 lg:hidden">
                <div className="h-8 w-8 rounded-lg bg-[var(--accent)] flex items-center justify-center">
                  <ShoppingBag className="h-4 w-4 text-black" aria-hidden="true" />
                </div>
                <span className="text-xl font-bold tracking-tight text-[hsl(var(--foreground))]">{APP_NAME}</span>
              </div>

              <h1 className="text-3xl font-bold tracking-tight text-[hsl(var(--foreground))] mb-2">
                {t("login.heading")}
              </h1>
              <p className="text-[hsl(var(--muted-foreground))]">
                {t("login.subheading")}{" "}
                <Link
                  href="/signup"
                  className="text-[var(--accent)] font-medium hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded"
                >
                  {t("login.signupLink")}
                </Link>
              </p>
            </div>
          </Reveal>

          {/* Email not confirmed banner */}
          {needsConfirmation && (
            <Reveal>
              <div className="mb-6 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4">
                <p className="text-sm font-medium text-amber-600 dark:text-amber-400 mb-1">
                  {t("login.confirmationRequired")}
                </p>
                <p className="text-xs text-amber-600/80 dark:text-amber-400/80 mb-3">
                  {t("login.confirmationMessage")}
                </p>
                {resendSuccess ? (
                  <p className="text-xs font-medium text-green-600 dark:text-green-400">
                    {t("login.resendSuccess")}
                  </p>
                ) : (
                  <button
                    onClick={handleResend}
                    disabled={resendLoading}
                    className="text-xs font-semibold text-amber-600 dark:text-amber-400 underline underline-offset-2 hover:no-underline disabled:opacity-50 focus-visible:outline-none"
                  >
                    {resendLoading ? t("login.resendLoading") : t("login.resendAction")}
                  </button>
                )}
              </div>
            </Reveal>
          )}

          {/* General error */}
          {errors.general && (
            <Reveal>
              <div className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4">
                <p className="text-sm text-red-600 dark:text-red-400">{errors.general}</p>
              </div>
            </Reveal>
          )}

          <Reveal delay={0.1}>
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Email field */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-[hsl(var(--foreground))] mb-1.5"
                >
                  {t("login.emailLabel")}
                </label>
                <div className="relative">
                  <Mail
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[hsl(var(--muted-foreground))]"
                    aria-hidden="true"
                  />
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t("login.emailPlaceholder")}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className={cn(
                      "w-full rounded-xl border bg-[hsl(var(--card))] pl-10 pr-4 py-3 text-sm text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))] transition-all duration-200 outline-none",
                      "focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent",
                      errors.email
                        ? "border-red-500/60 focus:ring-red-500"
                        : "border-[hsl(var(--border))]"
                    )}
                  />
                </div>
                {errors.email && (
                  <p id="email-error" className="mt-1.5 text-xs text-red-500" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Password field */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="password"
                    className="block text-sm font-medium text-[hsl(var(--foreground))]"
                  >
                    {t("login.passwordLabel")}
                  </label>
                  <Link
                    href="/forgot-password"
                    className="text-xs text-[hsl(var(--muted-foreground))] hover:text-[var(--accent)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded"
                  >
                    {t("login.forgotPassword")}
                  </Link>
                </div>
                <div className="relative">
                  <Lock
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[hsl(var(--muted-foreground))]"
                    aria-hidden="true"
                  />
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={t("login.passwordPlaceholder")}
                    aria-invalid={!!errors.password}
                    aria-describedby={errors.password ? "password-error" : undefined}
                    className={cn(
                      "w-full rounded-xl border bg-[hsl(var(--card))] pl-10 pr-12 py-3 text-sm text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))] transition-all duration-200 outline-none",
                      "focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent",
                      errors.password
                        ? "border-red-500/60 focus:ring-red-500"
                        : "border-[hsl(var(--border))]"
                    )}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? t("login.hidePassword") : t("login.showPassword")}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors focus-visible:outline-none"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p id="password-error" className="mt-1.5 text-xs text-red-500" role="alert">
                    {errors.password}
                  </p>
                )}
              </div>

              {/* Submit */}
              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: loading ? 1 : 1.02 }}
                whileTap={{ scale: loading ? 1 : 0.98 }}
                className={cn(
                  "w-full flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3.5 text-sm font-semibold text-black transition-all duration-200",
                  "hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2",
                  "disabled:opacity-60 disabled:cursor-not-allowed disabled:scale-100",
                  "shadow-[0_4px_16px_var(--accent)/30]"
                )}
              >
                {loading ? (
                  <>
                    <svg
                      className="h-4 w-4 animate-spin"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                    </svg>
                    {t("login.signingIn")}
                  </>
                ) : (
                  <>
                    {t("login.submit")}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </motion.button>
            </form>
          </Reveal>

          {/* Divider */}
          <Reveal delay={0.15}>
            <div className="my-8 flex items-center gap-4">
              <div className="flex-1 h-px bg-[hsl(var(--border))]" />
              <span className="text-xs text-[hsl(var(--muted-foreground))]">{t("login.orContinueWith")}</span>
              <div className="flex-1 h-px bg-[hsl(var(--border))]" />
            </div>
          </Reveal>

          {/* Social proof strip */}
          <Reveal delay={0.2}>
            <div className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="flex -space-x-2">
                  {[
                    "/images/customer-avatar-woman-smiling.jpg",
                    "/images/customer-avatar-man-casual.jpg",
                    "/images/customer-avatar-woman-professional.jpg",
                  ].map((src, i) => (
                    <img
                      key={i}
                      src={src}
                      alt=""
                      className="h-8 w-8 rounded-full border-2 border-[hsl(var(--card))] object-cover"
                    />
                  ))}
                </div>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="h-3 w-3 fill-[var(--accent)] text-[var(--accent)]" aria-hidden="true" />
                  ))}
                </div>
              </div>
              <p className="text-sm text-[hsl(var(--muted-foreground))] leading-relaxed">
                {t("login.socialProof")}
              </p>
            </div>
          </Reveal>
        </div>
      </motion.div>
    </main>
  );
}