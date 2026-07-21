import fs from "fs";
import path from "path";
import crypto from "crypto";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const PUBLIC = path.join(ROOT, "public");

const PRODUCT_SLUGS = [
  "aurora-wireless-earbuds-pro", "horizon-wireless-charger-pad", "nova-smart-speaker-mini",
  "lumen-smart-desk-lamp", "pure-humidifier-ultra", "ambient-led-strip-lights",
  "aero-portable-blender", "precision-pour-kettle", "smart-food-scale-pro",
  "silken-skincare-device", "radiant-sonic-cleanser", "luxe-hair-styler-pro",
  "flux-gaming-headset", "vertex-mechanical-keyboard", "react-gaming-mouse-pad",
  "carbon-laptop-stand", "zen-ergonomic-office-chair", "focus-noise-canceling-headphones",
  "pulse-fitness-tracker-band", "stride-running-earbuds", "core-yoga-mat-elite",
  "orbit-smart-watch-band", "prism-sunglasses-tech", "weave-minimalist-backpack",
  "gentle-baby-monitor-hd", "calm-night-projector", "soft-touch-bottle-warmer",
  "smart-pet-feeder-auto", "glow-pet-collar-led", "cozy-pet-bed-premium",
  "vital-blood-pressure-monitor", "breathe-air-purifier-mini", "rest-sleep-tracker-ring",
  "cascade-shower-head-pro", "mirror-smart-bathroom-led", "spa-heated-towel-warmer",
];

const CATEGORIES = [
  "electronics", "home", "kitchen", "beauty", "gaming", "office",
  "sports", "fashion", "baby", "pet", "health", "bathroom",
];

/** Verified working Unsplash IDs from existing script */
const WORKING = [
  "photo-1608043152269-423dbba4e7e1",
  "photo-1507473885765-e6ed057f782c",
  "photo-1558618666-fcd25c85cd64",
  "photo-1555041469-a586c61ea9bc",
  "photo-1586201375761-83865001e31c",
  "photo-1556228578-0d85b1a4d571",
  "photo-1618366712010-f4ae9c647dcb",
  "photo-1527864550417-7fd91fc51a46",
  "photo-1505740420928-5e560c06d30e",
  "photo-1572569511254-d8f925fe2cbb",
  "photo-1601925260368-ae2f83cf8b7f",
  "photo-1572635196237-14b3f281503f",
  "photo-1553062407-98eeb64c6a62",
  "photo-1584515933487-779824d29309",
  "photo-1601758228041-f3b2795255f1",
  "photo-1559757148-5c350d0d3c56",
  "photo-1618005182384-a83a8bd57fbe",
  "photo-1600566753086-00f18fb6b3ea",
  "photo-1497366216548-37526070297c",
  "photo-1542751371-adc38448a05e",
  "photo-1571019614242-c5c5dee9f50b",
  "photo-1445205170230-053b83016050",
  "photo-1596462502278-27bfdc403348",
  "photo-1518770660439-4636190af475",
];

function hash(s) {
  return crypto.createHash("md5").update(s).digest("hex");
}

async function download(url, dest) {
  const res = await fetch(url, { headers: { "User-Agent": "TJKHoldings/1.0" } });
  if (!res.ok) throw new Error(`${res.status}`);
  fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer()));
}

async function ensureImage(dest, seed) {
  if (fs.existsSync(dest) && fs.statSync(dest).size > 5000) return;
  const photoId = WORKING[parseInt(hash(seed).slice(0, 8), 16) % WORKING.length];
  const url = `https://images.unsplash.com/${photoId}?w=800&q=80&fit=crop&auto=format`;
  await download(url, dest);
}

async function main() {
  const productsDir = path.join(PUBLIC, "products");
  const categoriesDir = path.join(PUBLIC, "categories");
  const heroDir = path.join(PUBLIC, "hero");
  const bannersDir = path.join(PUBLIC, "banners");

  for (const dir of [productsDir, categoriesDir, heroDir, bannersDir]) {
    fs.mkdirSync(dir, { recursive: true });
  }

  for (const slug of PRODUCT_SLUGS) {
    for (const n of [1, 2]) {
      const dest = path.join(productsDir, `${slug}-${n}.jpg`);
      try {
        await ensureImage(dest, `${slug}-${n}`);
        console.log(`✓ ${slug}-${n}.jpg`);
      } catch (e) {
        console.warn(`✗ ${slug}-${n}: ${e.message}`);
      }
    }
  }

  for (const slug of CATEGORIES) {
    const dest = path.join(categoriesDir, `${slug}.jpg`);
    try {
      await ensureImage(dest, `cat-${slug}`);
      console.log(`✓ categories/${slug}.jpg`);
    } catch (e) {
      console.warn(`✗ categories/${slug}: ${e.message}`);
    }
  }

  const heroSrc = path.join(productsDir, "aurora-wireless-earbuds-pro-1.jpg");
  const heroDest = path.join(heroDir, "hero-product.jpg");
  if (fs.existsSync(heroSrc)) fs.copyFileSync(heroSrc, heroDest);

  for (const [file, seed] of [
    ["about.jpg", "banner-about"],
    ["featured.jpg", "banner-featured"],
    ["innovation.jpg", "banner-innovation"],
  ]) {
    await ensureImage(path.join(bannersDir, file), seed);
    console.log(`✓ banners/${file}`);
  }

  console.log("All images ready.");
}

main().catch(console.error);
