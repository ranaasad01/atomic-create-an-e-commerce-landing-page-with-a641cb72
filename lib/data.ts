export interface NavLink {
  label: string;
  href: string;
  key: string;
}

export const BRAND = {
  name: "NovaDrop",
  tagline: "Bold products. Fair prices. Delivered fast.",
  email: "support@novadrop.com",
  social: {
    instagram: "https://instagram.com/novadrop",
    tiktok: "https://tiktok.com/@novadrop",
    pinterest: "https://pinterest.com/novadrop",
  },
} as const;

export const navLinks: NavLink[] = [
  { label: "Home", href: "/", key: "home" },
  { label: "New Arrivals", href: "#featured-products", key: "new-arrivals" },
  { label: "Categories", href: "#categories", key: "categories" },
  { label: "Deals", href: "#newsletter-cta", key: "deals" },
];

export const authNavLinks: NavLink[] = [
  { label: "Sign In", href: "/login", key: "sign-in" },
  { label: "Join Free", href: "/signup", key: "join-free" },
];

export interface Product {
  id: string;
  name: string;
  description: string | null;
  price: string;
  category: string;
  image_url: string | null;
  is_featured: boolean;
  stock: number;
  created_at: string;
}

export interface CartItem {
  id: string;
  created_at: string;
  user_id: string;
  product_id: string;
  quantity: number;
}