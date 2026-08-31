"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Camera as Instagram, Heart } from 'lucide-react';
import { BRAND } from "@/lib/data";

export default function Footer() {
  const t = useTranslations();
  const pathname = usePathname();

  const footerItems = (
    Array.isArray(t.raw("footer")) ? t.raw("footer") : []
  ) as string[];

  const columns = [
    {
      heading: "Shop",
      links: [
        { label: "New Arrivals", href: "/#featured-products" },
        { label: "Best Sellers", href: "/#featured-products" },
        { label: "Sale", href: "/#categories" },
        { label: "Gift Cards", href: "/" },
      ],
    },
    {
      heading: "Help",
      links: [
        { label: "Track My Order", href: "/" },
        { label: "Returns", href: "/" },
        { label: "Size Guide", href: "/" },
        { label: "FAQs", href: "/" },
      ],
    },
    {
      heading: "Company",
      links: [
        { label: "About Us", href: "/" },
        { label: "Careers", href: "/" },
        { label: "Press", href: "/" },
        { label: "Sustainability", href: "/" },
      ],
    },
    {
      heading: "Legal",
      links: [
        { label: "Privacy Policy", href: "/" },
        { label: "Terms of Service", href: "/" },
        { label: "Cookie Settings", href: "/" },
      ],
    },
  ];

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith("#")) {
      if (pathname === "/") {
        e.preventDefault();
        document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <footer className="bg-[var(--card)] border-t border-[var(--border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Top grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 mb-12">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-4">
              <span className="text-2xl font-bold tracking-tight text-[var(--foreground)]">
                Nova<span className="text-[var(--primary)]">Drop</span>
              </span>
            </Link>
            <p className="text-[var(--muted-foreground)] text-sm leading-relaxed max-w-xs">
              {BRAND.tagline}
            </p>
            <div className="mt-6 flex items-center gap-3">
              <motion.a
                href={BRAND.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, color: "var(--primary)" }}
                className="p-2 rounded-xl bg-[var(--background)] border border-[var(--border)] text-[var(--muted-foreground)] hover:text-[var(--primary)] hover:border-[var(--primary)]/40 transition-all duration-200"
                aria-label="NovaDrop on Instagram"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </motion.a>
            </div>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <div key={col.heading}>
              <h3 className="text-[var(--foreground)] font-semibold text-sm mb-4 tracking-wide uppercase">
                {col.heading}
              </h3>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      onClick={(e) => handleAnchorClick(e, link.href)}
                      className="text-[var(--muted-foreground)] text-sm hover:text-[var(--foreground)] transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter strip */}
        <div className="border-t border-[var(--border)] pt-10 mb-10">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <p className="text-[var(--foreground)] font-semibold text-base mb-1">
                Stay in the loop
              </p>
              <p className="text-[var(--muted-foreground)] text-sm">
                Weekly drops, exclusive codes, and style inspo — straight to your inbox.
              </p>
            </div>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex gap-2 w-full md:w-auto"
            >
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 md:w-64 px-4 py-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] text-sm focus:outline-none focus:border-[var(--primary)] transition-colors duration-200"
                aria-label="Email address for newsletter"
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="px-5 py-2.5 rounded-xl bg-[var(--primary)] text-white text-sm font-semibold hover:bg-[var(--accent)] transition-all duration-200 whitespace-nowrap"
              >
                Subscribe
              </motion.button>
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[var(--border)] pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[var(--muted-foreground)] text-xs">
            {footerItems[5] ?? "© 2024 NovaDrop Inc. All rights reserved."}
          </p>
          <p className="text-[var(--muted-foreground)] text-xs flex items-center gap-1">
            Made with{" "}
            <Heart className="h-3 w-3 text-[var(--primary)] fill-[var(--primary)]" aria-hidden="true" />{" "}
            for bold shoppers everywhere
          </p>
        </div>
      </div>
    </footer>
  );
}