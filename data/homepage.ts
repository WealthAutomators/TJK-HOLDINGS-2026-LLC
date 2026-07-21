import {
  Feature,
  HeroSlide,
  ProductSection,
  PromoBanner,
} from "@/types";

export const heroProduct = {
  slug: "aurora-wireless-earbuds-pro",
  heroImage: "/hero/hero-lifestyle.jpg",
  headline: "Technology Designed To Elevate Everyday Life.",
  subheadline:
    "Discover premium products engineered for modern living — where innovation meets everyday comfort.",
  primaryCta: { text: "Shop Collection", href: "/shop" },
  secondaryCta: { text: "Discover Innovation", href: "/#technology" },
  specCards: [
    { id: "1", icon: "truck", title: "Fast Shipping", description: "Free on orders over $75" },
    { id: "2", icon: "award", title: "Premium Quality", description: "Curated for excellence" },
    { id: "3", icon: "sparkles", title: "Curated Selection", description: "Handpicked innovations" },
  ],
};

export const heroSlides: HeroSlide[] = [
  {
    id: "1",
    image: "/hero/hero-product.jpg",
    headline: heroProduct.headline,
    description: heroProduct.subheadline,
    ctaText: heroProduct.primaryCta.text,
    ctaLink: heroProduct.primaryCta.href,
  },
];

export const technologyHighlights: Feature[] = [
  {
    id: "1",
    icon: "design",
    title: "Modern Design",
    description: "Products selected for clean aesthetics and intuitive functionality.",
  },
  {
    id: "2",
    icon: "truck",
    title: "Fast Delivery",
    description: "Free shipping on orders over $75. Delivered in 3–5 business days.",
  },
  {
    id: "3",
    icon: "award",
    title: "Quality Selection",
    description: "Every product meets our standards for durability and performance.",
  },
];

export const features: Feature[] = technologyHighlights;

export const dealsEndTime = new Date(Date.now() + 1000 * 60 * 60 * 18).toISOString();

export const homepageFeaturedSlugs = [
  "aurora-wireless-earbuds-pro",
  "lumen-smart-desk-lamp",
  "pulse-fitness-tracker-band",
  "vertex-mechanical-keyboard",
] as const;

export const homepageDealsSlugs = [
  "nova-smart-speaker-mini",
  "zen-ergonomic-office-chair",
  "pure-humidifier-ultra",
  "flux-gaming-headset",
] as const;

export const homepageBestsellerSlugs = [
  "horizon-wireless-charger-pad",
  "aero-portable-blender",
  "silken-skincare-device",
  "carbon-laptop-stand",
] as const;

export const homepageSectionSlugs: Record<string, readonly string[]> = {
  electronics: ["aurora-wireless-earbuds-pro", "horizon-wireless-charger-pad", "nova-smart-speaker-mini"],
  home: ["lumen-smart-desk-lamp", "pure-humidifier-ultra", "ambient-led-strip-lights"],
  kitchen: ["aero-portable-blender", "precision-pour-kettle", "smart-food-scale-pro"],
};

export const promotionalBanner: PromoBanner = {
  id: "1",
  title: "Engineered For Modern Living.",
  description:
    "TJK HOLDINGS 2026 LLC is your destination for thoughtfully selected products that combine quality, innovation, and value. Explore our curated collections today.",
  buttonText: "Explore More",
  buttonLink: "/shop",
  image: "/banners/innovation.jpg",
};

export const aboutSection = {
  title: "Innovation For Everyday Living",
  description:
    "At TJK HOLDINGS 2026 LLC, we believe technology should enhance daily life without complexity. Our curated marketplace brings together premium products from trusted categories.",
  checklist: [
    "Rigorously vetted product selection",
    "Premium materials and build quality",
    "Transparent pricing and policies",
    "Dedicated customer support",
  ],
  buttonText: "Learn More About Us",
  buttonLink: "/about",
  image: "/banners/about.jpg",
};

export const featuredCollection = {
  title: "Featured Products",
  description:
    "Handpicked innovations that represent the best of modern design, performance, and everyday utility.",
  bannerImage: "/banners/featured.jpg",
  categorySlug: "electronics",
};

export const productSections: ProductSection[] = [
  {
    id: "1",
    title: "Electronics",
    categorySlug: "electronics",
    viewMoreLink: "/categories/electronics",
  },
  {
    id: "2",
    title: "Home",
    categorySlug: "home",
    viewMoreLink: "/categories/home",
  },
  {
    id: "3",
    title: "Kitchen",
    categorySlug: "kitchen",
    viewMoreLink: "/categories/kitchen",
  },
];

export const bestSellerTabs = [
  { label: "All", slug: "all" },
  { label: "Electronics", slug: "electronics" },
  { label: "Home", slug: "home" },
  { label: "Gaming", slug: "gaming" },
];

export const newsletter = {
  title: "Stay Ahead.",
  description:
    "Subscribe for exclusive launches, curated collections, and special offers delivered to your inbox.",
  placeholder: "Enter your email address",
  buttonText: "Subscribe",
};

export const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];

/** Legacy export — kept for unused homepage components */
export const instagramPosts: { id: string; image: string; alt: string }[] = [];
