import { Category } from "@/types";

export const categories: Category[] = [
  {
    id: "1",
    slug: "electronics",
    name: "Electronics",
    image: "/categories/electronics.jpg",
    description: "Cutting-edge devices and smart accessories for connected living.",
    productCount: 3,
  },
  {
    id: "2",
    slug: "home",
    name: "Home",
    image: "/categories/home.jpg",
    description: "Modern home essentials designed for comfort and style.",
    productCount: 3,
  },
  {
    id: "3",
    slug: "kitchen",
    name: "Kitchen",
    image: "/categories/kitchen.jpg",
    description: "Precision kitchen tools and appliances for everyday cooking.",
    productCount: 3,
  },
  {
    id: "4",
    slug: "beauty",
    name: "Beauty",
    image: "/categories/beauty.jpg",
    description: "Premium beauty and grooming products for self-care rituals.",
    productCount: 3,
  },
  {
    id: "5",
    slug: "gaming",
    name: "Gaming",
    image: "/categories/gaming.jpg",
    description: "Performance gear and accessories for immersive gaming.",
    productCount: 3,
  },
  {
    id: "6",
    slug: "office",
    name: "Office",
    image: "/categories/office.jpg",
    description: "Ergonomic workspace solutions for productivity and focus.",
    productCount: 3,
  },
  {
    id: "7",
    slug: "sports",
    name: "Sports",
    image: "/categories/sports.jpg",
    description: "Active lifestyle gear engineered for performance.",
    productCount: 3,
  },
  {
    id: "8",
    slug: "fashion",
    name: "Fashion",
    image: "/categories/fashion.jpg",
    description: "Contemporary accessories and wearable tech.",
    productCount: 3,
  },
  {
    id: "9",
    slug: "baby",
    name: "Baby",
    image: "/categories/baby.jpg",
    description: "Safe, smart products for modern parenting.",
    productCount: 3,
  },
  {
    id: "10",
    slug: "pet",
    name: "Pet",
    image: "/categories/pet.jpg",
    description: "Innovative accessories for your companion animals.",
    productCount: 3,
  },
  {
    id: "11",
    slug: "health",
    name: "Health",
    image: "/categories/health.jpg",
    description: "Wellness technology for a healthier everyday.",
    productCount: 3,
  },
  {
    id: "12",
    slug: "bathroom",
    name: "Bathroom",
    image: "/categories/bathroom.jpg",
    description: "Smart bathroom essentials for a spa-like experience.",
    productCount: 3,
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
