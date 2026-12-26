export type ProductCategoryId =
  | "all"
  | "tops"
  | "dresses"
  | "bottoms"
  | "shorts"
  | "kids"
  | "sleepwear"
  | "joggers"
  | "underwear";

export interface ProductCategory {
  id: Exclude<ProductCategoryId, "all">;
  folder: string;
  label: string;
  description: string;
  cardAspectClass: string;
  intrinsicHeightHint: string;
}

export interface ProductItem {
  id: string;
  categoryId: Exclude<ProductCategoryId, "all">;
  categoryLabel: string;
  title: string;
  src: string;
  width: number;
  height: number;
  indexInCategory: number;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: "tops",
    folder: "01-Tops",
    label: "Tops",
    description: "Tees, knitwear, blouses & tanks",
    cardAspectClass: "aspect-square",
    intrinsicHeightHint: "440px",
  },
  {
    id: "dresses",
    folder: "02-Dresses",
    label: "Dresses",
    description: "Eyelet, ribbed, shirt & print dresses",
    cardAspectClass: "aspect-[3/4]",
    intrinsicHeightHint: "490px",
  },
  {
    id: "bottoms",
    folder: "03-Bottoms",
    label: "Bottoms",
    description: "Denim, cargo & wide-leg silhouettes",
    cardAspectClass: "aspect-[4/5]",
    intrinsicHeightHint: "470px",
  },
  {
    id: "shorts",
    folder: "04-Shorts",
    label: "Shorts",
    description: "Athletic, woven & printed shorts",
    cardAspectClass: "aspect-[4/3]",
    intrinsicHeightHint: "360px",
  },
  {
    id: "kids",
    folder: "05-Kids",
    label: "Kids",
    description: "Dresses, rompers, vests & sets",
    cardAspectClass: "aspect-square",
    intrinsicHeightHint: "440px",
  },
  {
    id: "sleepwear",
    folder: "06-Sleepwear",
    label: "Sleepwear",
    description: "Pajama sets, onesies & loungewear",
    cardAspectClass: "aspect-square",
    intrinsicHeightHint: "440px",
  },
  {
    id: "joggers",
    folder: "07-Joggers",
    label: "Joggers",
    description: "Track pants, cargo & fleece joggers",
    cardAspectClass: "aspect-[3/4]",
    intrinsicHeightHint: "490px",
  },
  {
    id: "underwear",
    folder: "08-Underwear",
    label: "Underwear",
    description: "Boxer trunks, briefs & multipacks",
    cardAspectClass: "aspect-square",
    intrinsicHeightHint: "440px",
  },
];

const RAW_PRODUCT_ITEMS: Array<{
  categoryId: Exclude<ProductCategoryId, "all">;
  file: string;
  title: string;
  width: number;
  height: number;
}> = [
  // 01-Tops (12)
  { categoryId: "tops", file: "01-olive-ruffle-top.jpg", title: "Olive Ruffle Top", width: 1328, height: 1840 },
  { categoryId: "tops", file: "02-beige-crew-neck-tee.jpg", title: "Beige Crew Neck Tee", width: 1584, height: 1616 },
  { categoryId: "tops", file: "03-camo-tee.jpg", title: "Camo Tee", width: 1600, height: 1520 },
  { categoryId: "tops", file: "04-light-blue-zip-pocket-top.jpg", title: "Light Blue Zip Pocket Top", width: 1616, height: 1584 },
  { categoryId: "tops", file: "05-black-floral-vneck-blouse.jpg", title: "Black Floral V-Neck Blouse", width: 1584, height: 1616 },
  { categoryId: "tops", file: "06-peach-puff-sleeve-tee.jpg", title: "Peach Puff Sleeve Tee", width: 1440, height: 1600 },
  { categoryId: "tops", file: "07-cream-leopard-sweater.jpg", title: "Cream Leopard Sweater", width: 1328, height: 1632 },
  { categoryId: "tops", file: "08-yellow-stripe-long-sleeve-top.jpg", title: "Yellow Stripe Long Sleeve", width: 1488, height: 1712 },
  { categoryId: "tops", file: "09-lavender-knot-tank.jpg", title: "Lavender Knot Tank", width: 1440, height: 1584 },
  { categoryId: "tops", file: "10-white-lotus-graphic-tee.jpg", title: "White Lotus Graphic Tee", width: 1600, height: 1600 },
  { categoryId: "tops", file: "11-navy-stripe-raglan-tee.jpg", title: "Navy Stripe Raglan Tee", width: 1456, height: 1424 },
  { categoryId: "tops", file: "12-charcoal-keyhole-top.jpg", title: "Charcoal Keyhole Top", width: 1424, height: 1456 },

  // 02-Dresses (7)
  { categoryId: "dresses", file: "01-white-eyelet-dress.jpg", title: "White Eyelet Dress", width: 1200, height: 1728 },
  { categoryId: "dresses", file: "02-coral-ribbed-dress.jpg", title: "Coral Ribbed Dress", width: 1200, height: 1968 },
  { categoryId: "dresses", file: "03-dusty-pink-shirt-dress.jpg", title: "Dusty Pink Shirt Dress", width: 1200, height: 1968 },
  { categoryId: "dresses", file: "04-olive-leaf-print-dress.jpg", title: "Olive Leaf Print Dress", width: 1264, height: 1744 },
  { categoryId: "dresses", file: "05-black-polka-dot-strap-dress.jpg", title: "Black Polka Dot Strap Dress", width: 1296, height: 1840 },
  { categoryId: "dresses", file: "06-green-smocked-strap-dress.jpg", title: "Green Smocked Strap Dress", width: 1424, height: 1680 },
  { categoryId: "dresses", file: "07-multicolor-floral-strap-dress.jpg", title: "Floral Strap Dress", width: 1248, height: 1696 },

  // 03-Bottoms (10)
  { categoryId: "bottoms", file: "01-khaki-cargo-pants.jpg", title: "Khaki Cargo Pants", width: 1424, height: 1680 },
  { categoryId: "bottoms", file: "02-steel-blue-cargo-pants.jpg", title: "Steel Blue Cargo Pants", width: 1280, height: 1792 },
  { categoryId: "bottoms", file: "03-light-wash-jeans.jpg", title: "Light Wash Jeans", width: 1248, height: 1648 },
  { categoryId: "bottoms", file: "04-medium-wash-jeans.jpg", title: "Medium Wash Jeans", width: 1408, height: 1632 },
  { categoryId: "bottoms", file: "05-dark-wash-skinny-jeans.jpg", title: "Dark Wash Skinny Jeans", width: 1408, height: 1760 },
  { categoryId: "bottoms", file: "06-navy-drawstring-wide-leg.jpg", title: "Navy Drawstring Wide Leg", width: 1200, height: 1824 },
  { categoryId: "bottoms", file: "07-grey-pattern-drawstring.jpg", title: "Grey Pattern Drawstring Pants", width: 1248, height: 1696 },
  { categoryId: "bottoms", file: "08-navy-pattern-pants.jpg", title: "Navy Pattern Pants", width: 1424, height: 1680 },
  { categoryId: "bottoms", file: "09-leaf-palazzo-pants.jpg", title: "Leaf Palazzo Pants", width: 1312, height: 1680 },
  { categoryId: "bottoms", file: "10-distressed-denim-shorts.jpg", title: "Distressed Denim Shorts", width: 1600, height: 1312 },

  // 04-Shorts (12)
  { categoryId: "shorts", file: "01-grey-running-shorts.jpg", title: "Grey Running Shorts", width: 2016, height: 1152 },
  { categoryId: "shorts", file: "02-white-orange-color-block.jpg", title: "White Orange Color Block Shorts", width: 1920, height: 1200 },
  { categoryId: "shorts", file: "03-mint-basketball-sweat-shorts.jpg", title: "Mint Basketball Sweat Shorts", width: 1792, height: 1312 },
  { categoryId: "shorts", file: "04-sky-blue-zip-pocket-shorts.jpg", title: "Sky Blue Zip Pocket Shorts", width: 1792, height: 1184 },
  { categoryId: "shorts", file: "05-black-aego-print-shorts.jpg", title: "Black Graphic Print Shorts", width: 1792, height: 1344 },
  { categoryId: "shorts", file: "06-light-blue-good-vibes.jpg", title: "Light Blue Printed Shorts", width: 1920, height: 1200 },
  { categoryId: "shorts", file: "07-magenta-aerosport-shorts.jpg", title: "Magenta Sport Shorts", width: 1792, height: 1216 },
  { categoryId: "shorts", file: "08-orange-pleated-shorts.jpg", title: "Orange Pleated Shorts", width: 1792, height: 1376 },
  { categoryId: "shorts", file: "09-olive-leaf-print-shorts.jpg", title: "Olive Leaf Print Shorts", width: 1712, height: 1376 },
  { categoryId: "shorts", file: "10-green-blue-color-block.jpg", title: "Green Blue Color Block Shorts", width: 1792, height: 1280 },
  { categoryId: "shorts", file: "11-retro-diamond-pattern.jpg", title: "Retro Diamond Shorts", width: 2064, height: 1216 },
  { categoryId: "shorts", file: "12-coral-floral-shorts.jpg", title: "Coral Floral Shorts", width: 1792, height: 1152 },

  // 05-Kids (10 — excludes 05-Kids-contact-sheet.jpg)
  { categoryId: "kids", file: "01-lavender-eyelet-dress.jpg", title: "Lavender Eyelet Dress", width: 1616, height: 1584 },
  { categoryId: "kids", file: "02-yellow-eyelet-dress.jpg", title: "Yellow Eyelet Dress", width: 1488, height: 1568 },
  { categoryId: "kids", file: "03-coral-eyelet-dress.jpg", title: "Coral Eyelet Dress", width: 1456, height: 1664 },
  { categoryId: "kids", file: "04-white-cold-shoulder-dress.jpg", title: "White Cold Shoulder Dress", width: 1408, height: 1472 },
  { categoryId: "kids", file: "05-cream-floral-dress.jpg", title: "Cream Floral Dress", width: 1584, height: 1616 },
  { categoryId: "kids", file: "06-striped-romper.jpg", title: "Striped Romper", width: 1408, height: 1456 },
  { categoryId: "kids", file: "07-red-plaid-shirt-dress.jpg", title: "Red Plaid Shirt Dress", width: 1616, height: 1472 },
  { categoryId: "kids", file: "08-grey-romper.jpg", title: "Grey Romper", width: 1344, height: 1584 },
  { categoryId: "kids", file: "09-denim-vest.jpg", title: "Denim Vest", width: 1376, height: 1744 },
  { categoryId: "kids", file: "10-toddler-overalls-set.jpg", title: "Toddler Overalls Set", width: 1344, height: 1632 },

  // 06-Sleepwear (9)
  { categoryId: "sleepwear", file: "01-christmas-fair-isle-onesie.jpg", title: "Fair Isle Onesie", width: 1584, height: 1616 },
  { categoryId: "sleepwear", file: "02-navy-snowflake-onesie.jpg", title: "Navy Snowflake Onesie", width: 1584, height: 1616 },
  { categoryId: "sleepwear", file: "03-rust-floral-jumpsuit.jpg", title: "Rust Floral Jumpsuit", width: 1232, height: 1760 },
  { categoryId: "sleepwear", file: "04-red-dkny-tee-leggings.jpg", title: "Red Tee & Leggings Set", width: 1344, height: 1632 },
  { categoryId: "sleepwear", file: "05-black-plaid-pajama-set.jpg", title: "Black Plaid Pajama Set", width: 1344, height: 1776 },
  { categoryId: "sleepwear", file: "06-olive-kenneth-cole-hoodie-joggers.jpg", title: "Olive Hoodie & Joggers Set", width: 1680, height: 1440 },
  { categoryId: "sleepwear", file: "07-light-blue-pajama-set.jpg", title: "Light Blue Pajama Set", width: 1440, height: 1568 },
  { categoryId: "sleepwear", file: "08-beige-plaid-pajama-set.jpg", title: "Beige Plaid Pajama Set", width: 1248, height: 1760 },
  { categoryId: "sleepwear", file: "09-cream-floral-pajama-set.jpg", title: "Cream Floral Pajama Set", width: 1440, height: 1568 },

  // 07-Joggers (12)
  { categoryId: "joggers", file: "01-light-grey-joggers.jpg", title: "Light Grey Joggers", width: 1104, height: 1872 },
  { categoryId: "joggers", file: "02-beige-zip-pocket-joggers.jpg", title: "Beige Zip Pocket Joggers", width: 1168, height: 1792 },
  { categoryId: "joggers", file: "03-light-blue-joggers.jpg", title: "Light Blue Joggers", width: 1168, height: 1856 },
  { categoryId: "joggers", file: "04-pink-cream-color-block-rubg.jpg", title: "Pink Cream Color Block Joggers", width: 1408, height: 1760 },
  { categoryId: "joggers", file: "05-navy-joggers.jpg", title: "Navy Joggers", width: 1168, height: 1856 },
  { categoryId: "joggers", file: "06-black-umbro-track-pants.jpg", title: "Black Track Pants", width: 1344, height: 1872 },
  { categoryId: "joggers", file: "07-steel-blue-joggers.jpg", title: "Steel Blue Joggers", width: 1296, height: 1920 },
  { categoryId: "joggers", file: "08-charcoal-aero87-joggers.jpg", title: "Charcoal Graphic Joggers", width: 1344, height: 1632 },
  { categoryId: "joggers", file: "09-mauve-cargo-joggers.jpg", title: "Mauve Cargo Joggers", width: 1376, height: 1696 },
  { categoryId: "joggers", file: "10-pink-script-sweatpants.jpg", title: "Pink Script Sweatpants", width: 1488, height: 1648 },
  { categoryId: "joggers", file: "11-camo-joggers.jpg", title: "Camo Joggers", width: 1344, height: 1872 },
  { categoryId: "joggers", file: "12-khaki-olive-joggers.jpg", title: "Khaki Olive Joggers", width: 1376, height: 1696 },

  // 08-Underwear (10)
  { categoryId: "underwear", file: "01-steel-blue-boxer-trunks.jpg", title: "Steel Blue Boxer Trunks", width: 1792, height: 1248 },
  { categoryId: "underwear", file: "02-grey-trunks-navy-waistband.jpg", title: "Grey Trunks Navy Waistband", width: 1792, height: 1376 },
  { categoryId: "underwear", file: "03-mint-splatter-trunks.jpg", title: "Mint Splatter Trunks", width: 1792, height: 1152 },
  { categoryId: "underwear", file: "04-white-tiny-print-boxer-briefs.jpg", title: "White Print Boxer Briefs", width: 1600, height: 1600 },
  { categoryId: "underwear", file: "05-eyeball-print-trunks.jpg", title: "Novelty Print Trunks", width: 1664, height: 1456 },
  { categoryId: "underwear", file: "06-navy-floral-lace-shorts.jpg", title: "Navy Floral Lace Shorts", width: 1488, height: 1408 },
  { categoryId: "underwear", file: "07-womens-7-brief-multipack.jpg", title: "Women's 7-Pack Briefs", width: 1312, height: 1920 },
  { categoryId: "underwear", file: "08-womens-6-bow-brief-multipack.jpg", title: "Women's 6-Pack Bow Briefs", width: 1408, height: 1456 },
  { categoryId: "underwear", file: "09-mens-trunk-multipack.jpg", title: "Men's Trunk Multipack", width: 1568, height: 1456 },
  { categoryId: "underwear", file: "10-womens-5-brief-multipack.jpg", title: "Women's 5-Pack Briefs", width: 1392, height: 1616 },
];

const categoryMap = new Map(PRODUCT_CATEGORIES.map((c) => [c.id, c]));
const perCategoryCounter = new Map<string, number>();

export const PRODUCT_ITEMS: ProductItem[] = RAW_PRODUCT_ITEMS.map((item) => {
  const category = categoryMap.get(item.categoryId)!;
  const nextIdx = (perCategoryCounter.get(item.categoryId) ?? 0) + 1;
  perCategoryCounter.set(item.categoryId, nextIdx);

  return {
    id: `${item.categoryId}-${String(nextIdx).padStart(2, "0")}`,
    categoryId: item.categoryId,
    categoryLabel: category.label,
    title: item.title,
    src: `/BYZID-Product-Images/${category.folder}/${item.file}`,
    width: item.width,
    height: item.height,
    indexInCategory: nextIdx,
  };
});

export const PRODUCTS_BY_CATEGORY = PRODUCT_CATEGORIES.reduce(
  (acc, cat) => {
    acc[cat.id] = PRODUCT_ITEMS.filter((item) => item.categoryId === cat.id);
    return acc;
  },
  {} as Record<Exclude<ProductCategoryId, "all">, ProductItem[]>
);
