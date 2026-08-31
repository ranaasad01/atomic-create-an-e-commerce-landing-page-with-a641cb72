"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Eye, EyeOff, Check, X, ArrowRight, ShoppingBag, Sparkles, Shield, Zap } from 'lucide-react';
import { useTranslations } from "next-intl";
import { createClient } from "@/lib/supabase/client";
import { Reveal } from "@/components/Reveal";
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/motion";
import { cn } from "@/lib/utils";
type APP_NAME = any;
const APP_NAME: any = [];

const PERKS = [
  { icon: ShoppingBag, label: "signup.perk1" },
  { icon: Sparkles, label: "signup.perk2" },
  { icon: Shield, label: "signup.perk3" },
  { icon: Zap, label: "signup.perk4" },
];

function getPasswordStrength(password: string): { score: number; label: string; color: string } {
  if (!password) return { score: 0, label: "", color: "" };
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  if (password.length >= 12) score++;

  if (score <= 1) return { score, label: "Weak", color: "bg-red-500" };
  if (score <= 2) return { score, label: "Fair", color: "bg-orange-400" };
  if (score <= 3) return { score, label: "Good", color: "bg-yellow-400" };
  return { score, label: "Strong", color: "bg-green-500" };
}

export default function SignupPage() {
  const t = useTranslations();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");
  const [success, setSuccess] = useState(false);

  const strength = getPasswordStrength(password);
  const passwordsMatch = confirmPassword.length > 0 && password === confirmPassword;
  const passwordsMismatch = confirmPassword.length > 0 && password !== confirmPassword;

  function validate(): boolean {
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = t("signup.error.nameRequired");
    if (!email.trim()) next.email = t("signup.error.emailRequired");
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = t("signup.error.emailInvalid");
    if (!password) next.password = t("signup.error.passwordRequired");
    else if (password.length < 8) next.password = t("signup.error.passwordShort");
    if (!confirmPassword) next.confirmPassword = t("signup.error.confirmRequired");
    else if (password !== confirmPassword) next.confirmPassword = t("signup.error.passwordMismatch");
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setServerError("");
    if (!validate()) return;
    setLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { full_name: name } },
      });
      if (error) {
        setServerError(error.message);
      } else {
        setSuccess(true);
      }
    } catch {
      setServerError(t("signup.error.generic"));
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen flex items-stretch bg-[var(--background)]">
      {/* Left — Form Panel */}
      <div className="flex flex-1 flex-col justify-center px-6 py-16 sm:px-10 lg:px-16 xl:px-24">
        <Reveal className="w-full max-w-md mx-auto">
          {/* Logo */}
          <Link href="/" className="inline-flex items-center gap-2 mb-10 group">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent)] shadow-[0_2px_12px_rgba(0,0,0,0.15)]">
              <ShoppingBag className="h-5 w-5 text-black" aria-hidden="true" />
            </span>
            <span className="text-xl font-bold tracking-tight text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors duration-200">
              {APP_NAME}
            </span>
          </Link>

          {success ? (
            <motion.div
              variants={scaleIn}
              initial="hidden"
              animate="visible"
              className="rounded-2xl border border-green-500/20 bg-green-500/10 p-8 text-center"
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-500/20">
                <Check className="h-7 w-7 text-green-500" aria-hidden="true" />
              </div>
              <h2 className="text-xl font-bold text-[var(--foreground)] mb-2">{t("signup.success.title")}</h2>
              <p className="text-sm text-[var(--muted-foreground)] mb-6">{t("signup.success.body")}</p>
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-black hover:opacity-90 transition-opacity"
              >
                {t("signup.success.cta")}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </motion.div>
          ) : (
            <>
              <h1 className="text-3xl font-bold tracking-tight text-[var(--foreground)] mb-1">
                {t("signup.heading")}
              </h1>
              <p className="text-sm text-[var(--muted-foreground)] mb-8">
                {t("signup.subheading")}{" "}
                <Link href="/login" className="text-[var(--accent)] font-medium hover:underline">
                  {t("signup.loginLink")}
                </Link>
              </p>

              {serverError && (
                <motion.div
                  variants={fadeInUp}
                  initial="hidden"
                  animate="visible"
                  className="mb-5 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400"
                >
                  {serverError}
                </motion.div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-[var(--foreground)] mb-1.5">
                    {t("signup.nameLabel")}
                  </label>
                  <input
                    id="name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t("signup.namePlaceholder")}
                    className={cn(
                      "w-full rounded-xl border bg-[var(--card)] px-4 py-3 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] outline-none transition-all duration-200",
                      "focus:ring-2 focus:ring-[var(--accent)]/40 focus:border-[var(--accent)]",
                      errors.name ? "border-red-500/60" : "border-[var(--border)]"
                    )}
                  />
                  {errors.name && <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-[var(--foreground)] mb-1.5">
                    {t("signup.emailLabel")}
                  </label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t("signup.emailPlaceholder")}
                    className={cn(
                      "w-full rounded-xl border bg-[var(--card)] px-4 py-3 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] outline-none transition-all duration-200",
                      "focus:ring-2 focus:ring-[var(--accent)]/40 focus:border-[var(--accent)]",
                      errors.email ? "border-red-500/60" : "border-[var(--border)]"
                    )}
                  />
                  {errors.email && <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>}
                </div>

                {/* Password */}
                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-[var(--foreground)] mb-1.5">
                    {t("signup.passwordLabel")}
                  </label>
                  <div className="relative">
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={t("signup.passwordPlaceholder")}
                      className={cn(
                        "w-full rounded-xl border bg-[var(--card)] px-4 py-3 pr-11 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] outline-none transition-all duration-200",
                        "focus:ring-2 focus:ring-[var(--accent)]/40 focus:border-[var(--accent)]",
                        errors.password ? "border-red-500/60" : "border-[var(--border)]"
                      )}
                    />
                    <button
                      type="button"
                      aria-label={showPassword ? t("signup.hidePassword") : t("signup.showPassword")}
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  {/* Strength bar */}
                  {password.length > 0 && (
                    <div className="mt-2 space-y-1">
                      <div className="flex gap-1">
                        {[1, 2, 3, 4].map((seg) => (
                          <div
                            key={seg}
                            className={cn(
                              "h-1 flex-1 rounded-full transition-all duration-300",
                              strength.score >= seg ? strength.color : "bg-[var(--border)]"
                            )}
                          />
                        ))}
                      </div>
                      <p className="text-xs text-[var(--muted-foreground)]">
                        {t("signup.passwordStrength")}: <span className="font-medium text-[var(--foreground)]">{strength.label}</span>
                      </p>
                    </div>
                  )}
                  {errors.password && <p className="mt-1.5 text-xs text-red-400">{errors.password}</p>}
                </div>

                {/* Confirm Password */}
                <div>
                  <label htmlFor="confirmPassword" className="block text-sm font-medium text-[var(--foreground)] mb-1.5">
                    {t("signup.confirmLabel")}
                  </label>
                  <div className="relative">
                    <input
                      id="confirmPassword"
                      type={showConfirm ? "text" : "password"}
                      autoComplete="new-password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder={t("signup.confirmPlaceholder")}
                      className={cn(
                        "w-full rounded-xl border bg-[var(--card)] px-4 py-3 pr-11 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] outline-none transition-all duration-200",
                        "focus:ring-2 focus:ring-[var(--accent)]/40 focus:border-[var(--accent)]",
                        errors.confirmPassword || passwordsMismatch ? "border-red-500/60" : passwordsMatch ? "border-green-500/60" : "border-[var(--border)]"
                      )}
                    />
                    <button
                      type="button"
                      aria-label={showConfirm ? t("signup.hidePassword") : t("signup.showPassword")}
                      onClick={() => setShowConfirm((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors"
                    >
                      {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                    {passwordsMatch && (
                      <Check className="absolute right-9 top-1/2 -translate-y-1/2 h-4 w-4 text-green-500" aria-hidden="true" />
                    )}
                    {passwordsMismatch && (
                      <X className="absolute right-9 top-1/2 -translate-y-1/2 h-4 w-4 text-red-400" aria-hidden="true" />
                    )}
                  </div>
                  {errors.confirmPassword && <p className="mt-1.5 text-xs text-red-400">{errors.confirmPassword}</p>}
                </div>

                {/* Submit */}
                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={{ scale: loading ? 1 : 1.02 }}
                  whileTap={{ scale: loading ? 1 : 0.98 }}
                  className="w-full rounded-xl bg-[var(--accent)] px-6 py-3.5 text-sm font-semibold text-black shadow-[0_2px_12px_rgba(0,0,0,0.15)] hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                      </svg>
                      {t("signup.submitting")}
                    </>
                  ) : (
                    <>
                      {t("signup.submit")}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </motion.button>

                <p className="text-center text-xs text-[var(--muted-foreground)]">
                  {t("signup.terms.prefix")}{" "}
                  <Link href="#" className="text-[var(--accent)] hover:underline">{t("signup.terms.tos")}</Link>
                  {" "}{t("signup.terms.and")}{" "}
                  <Link href="#" className="text-[var(--accent)] hover:underline">{t("signup.terms.privacy")}</Link>
                </p>
              </form>
            </>
          )}
        </Reveal>
      </div>

      {/* Right — Brand Panel (hidden on mobile) */}
      <div className="hidden lg:flex flex-1 flex-col justify-between relative overflow-hidden bg-[var(--accent)]">
        {/* Background texture */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 30% 20%, white 1px, transparent 1px), radial-gradient(circle at 70% 80%, white 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
        <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-black/10 blur-3xl" />

        <div className="relative z-10 flex flex-col justify-center h-full px-14 py-16">
          <Reveal delay={0.1}>
            <div className="mb-10">
              <span className="inline-flex items-center gap-2 rounded-full bg-black/10 px-4 py-1.5 text-xs font-semibold text-black/80 mb-6">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {t("signup.panel.badge")}
              </span>
              <h2 className="text-4xl font-bold tracking-tight text-black leading-tight mb-4">
                {t("signup.panel.heading")}
              </h2>
              <p className="text-base text-black/70 leading-relaxed max-w-sm">
                {t("signup.panel.body")}
              </p>
            </div>
          </Reveal>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-4"
          >
            {PERKS.map((perk, i) => (
              <motion.div
                key={perk.label}
                variants={fadeInUp}
                className="flex items-center gap-3"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-black/10">
                  <perk.icon className="h-4.5 w-4.5 text-black" aria-hidden="true" />
                </div>
                <span className="text-sm font-medium text-black/80">{t(perk.label)}</span>
              </motion.div>
            ))}
          </motion.div>

          <Reveal delay={0.4} className="mt-12">
            <div className="rounded-2xl bg-black/10 border border-black/10 p-6">
              <div className="flex items-center gap-3 mb-3">
                <img
                  src="https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/8a336b5356cb4b97aa4a22ff36df9aff.png"
                  alt="Customer testimonial"
                  className="h-10 w-10 rounded-full object-cover ring-2 ring-black/10"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).style.display = "none";
                  }}
                />
                <div>
                  <p className="text-sm font-semibold text-black">{t("signup.testimonial.name")}</p>
                  <p className="text-xs text-black/60">{t("signup.testimonial.role")}</p>
                </div>
              </div>
              <p className="text-sm text-black/75 leading-relaxed italic">
                {t("signup.testimonial.quote")}
              </p>
              <div className="flex gap-0.5 mt-3">
                {[1, 2, 3, 4, 5].map((s) => (
                  <svg key={s} className="h-3.5 w-3.5 fill-black/60" viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </main>
  );
}