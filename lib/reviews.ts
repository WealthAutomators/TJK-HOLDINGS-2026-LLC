import { ProductReview, RatingBreakdown } from "@/types";

const FIRST_NAMES = [
  "Sarah", "James", "Emily", "Michael", "Jessica", "David", "Amanda", "Robert",
  "Jennifer", "Chris", "Lauren", "Daniel", "Rachel", "Mark", "Ashley", "Brian",
  "Nicole", "Kevin", "Stephanie", "Jason", "Michelle", "Ryan", "Laura", "Eric",
  "Heather", "Matt", "Kimberly", "Andrew", "Lisa", "Thomas",
];

const LAST_INITIALS = "ABCDEFGHJKLMNPRSTW";

const REVIEW_PHOTOS = Array.from({ length: 8 }, (_, i) => `/reviews/review-${i + 1}.jpg`);

const REVIEW_TITLES_5 = [
  "Absolutely love these",
  "Best purchase I've made",
  "Exceeded my expectations",
  "Worth every penny",
  "So soft and luxurious",
  "Perfect quality",
  "Will buy again",
  "Highly recommend",
  "Exactly what I needed",
  "Outstanding quality",
  "My new favorite",
  "Couldn't be happier",
  "Fantastic product",
  "Great value for the price",
  "Surpassed expectations",
];

const REVIEW_TITLES_4 = [
  "Very good, minor issue",
  "Great overall",
  "Almost perfect",
  "Good quality, slow shipping",
  "Really nice, slightly smaller than expected",
  "Solid purchase",
  "Happy with it",
  "Good but not perfect",
];

const REVIEW_TITLES_3 = [
  "Decent but expected more",
  "It's okay",
  "Average quality",
  "Mixed feelings",
  "Not bad, not great",
];

const BODIES_5 = [
  "I've tried a lot of products in this category and this one stands out. Build quality is excellent, setup was effortless, and performance exceeds expectations. Already recommended to friends.",
  "Bought this after reading the reviews and I'm so glad I did. The design is sleek, it works flawlessly, and the attention to detail is immediately noticeable. Exactly what I needed.",
  "Replaced my old device with this and the difference is night and day. Premium feel, reliable performance, and it looks great in my space. Very impressed with TJK HOLDINGS.",
  "I've had this for about two months now and it still performs like new. No issues, no wear — just consistent quality. The specs were accurate and delivery was fast.",
  "Gifted this to a family member and they absolutely loved it. That says it all. Ordering another one for myself now.",
  "The performance on this is incredible. Fast, responsive, and intuitive to use. Haven't found anything comparable at this price point.",
  "Quality you can feel the moment you unbox it. Well-built, thoughtfully designed, and it integrates seamlessly into daily life. 10/10 would recommend.",
  "Our previous product was outdated and frustrating. This is the complete opposite — modern, reliable, and genuinely useful every day. Very happy customer.",
  "I was skeptical about ordering online but TJK HOLDINGS delivered. Fast shipping and the product quality is top notch. Zero issues after weeks of daily use.",
  "Perfect balance of form and function. Looks premium on the desk and performs exactly as described. Details matter and TJK nailed it.",
];

const BODIES_4 = [
  "Really great product overall. Well-built and performs as advertised. Took a little longer to ship than expected but the product itself is excellent. Would still recommend.",
  "Good quality for the price. Works well and the design is clean. Only reason for 4 stars instead of 5 is it's slightly smaller than I imagined from the photos.",
  "Very pleased with the purchase. The finish is beautiful and it feels premium. Lost one star because the packaging could be nicer for gifting, but the product itself is excellent.",
  "Solid product that does the job well. Reliable and well-designed. My only note is the manual could be clearer, but setup was still straightforward.",
  "Happy with this purchase. Good performance and intuitive controls. Would have given 5 stars if battery life was slightly longer, but it's still very good.",
];

const BODIES_3 = [
  "It's fine. Not bad quality but I expected more given the price point and reviews. It works, but I've seen better from other brands at similar price.",
  "Decent product. Performance is okay but not amazing. It looks nice and functions as described. Might improve with a firmware update — we'll see.",
  "Average product. Does what it's supposed to do but nothing special stood out to me. Shipping was quick at least.",
];

function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

function seededRandom(seed: number): () => number {
  return () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
}

function pick<T>(arr: T[], rand: () => number): T {
  return arr[Math.floor(rand() * arr.length)];
}

function formatDate(daysAgo: number): string {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

export function generateReviewsForProduct(productId: string, productName: string): ProductReview[] {
  const seed = hashString(productId);
  const rand = seededRandom(seed);
  const count = 10 + Math.floor(rand() * 11);

  const reviews: ProductReview[] = [];

  const ratingDistribution: number[] = [];
  for (let i = 0; i < count; i++) {
    const r = rand();
    if (r < 0.62) ratingDistribution.push(5);
    else if (r < 0.85) ratingDistribution.push(4);
    else if (r < 0.95) ratingDistribution.push(3);
    else if (r < 0.98) ratingDistribution.push(2);
    else ratingDistribution.push(1);
  }

  ratingDistribution.sort((a, b) => b - a);

  for (let i = 0; i < count; i++) {
    const rating = ratingDistribution[i];
    const firstName = pick(FIRST_NAMES, rand);
    const lastInitial = LAST_INITIALS[Math.floor(rand() * LAST_INITIALS.length)];

    let title: string;
    let body: string;

    if (rating >= 5) {
      title = pick(REVIEW_TITLES_5, rand);
      body = pick(BODIES_5, rand);
    } else if (rating >= 4) {
      title = pick(REVIEW_TITLES_4, rand);
      body = pick(BODIES_4, rand);
    } else {
      title = pick(REVIEW_TITLES_3, rand);
      body = pick(BODIES_3, rand);
    }

    if (i === 0) {
      body = body.replace("these", productName.split(" ").slice(-2).join(" ").toLowerCase() || "these");
    }

    const daysAgo = Math.floor(rand() * 365) + 1;
    const hasImage = rating >= 4 && rand() > 0.75;

    reviews.push({
      id: `${productId}-review-${i}`,
      productId,
      name: `${firstName} ${lastInitial}.`,
      rating,
      title,
      body,
      date: formatDate(daysAgo),
      verified: rand() > 0.15,
      helpful: Math.floor(rand() * 48),
      image: hasImage ? REVIEW_PHOTOS[Math.floor(rand() * REVIEW_PHOTOS.length)] : undefined,
    });
  }

  return reviews.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getRatingBreakdown(reviews: ProductReview[]): RatingBreakdown {
  const breakdown: RatingBreakdown = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  reviews.forEach((r) => {
    const key = r.rating as keyof RatingBreakdown;
    if (key >= 1 && key <= 5) breakdown[key]++;
  });
  return breakdown;
}

export function getAverageRating(reviews: ProductReview[]): number {
  if (reviews.length === 0) return 0;
  const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
  return Math.round((sum / reviews.length) * 10) / 10;
}

export function getReviewCount(reviews: ProductReview[]): number {
  return reviews.length;
}
