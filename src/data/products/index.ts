import { bedroomProducts } from "./bedroom";
import { doorWindowProducts } from "./door-window";
import { livingRoomProducts } from "./living-room";
import type { Product } from "./types";

export type { Product } from "./types";

export const products: Product[] = [
  ...bedroomProducts,
  ...livingRoomProducts,
  ...doorWindowProducts,
];

export const productCategories = Array.from(
  new Map(
    products.map((product) => [
      product.categorySlug,
      { slug: product.categorySlug, title: product.categoryName },
    ]),
  ).values(),
);

const homepageProductSlugs = [
  "bedroom-king-size-beds",
  "bedroom-queen-size-beds",
  "living-room-sofa-sets",
  "doors-and-windows",
];

export const homepageRecentProducts = homepageProductSlugs.map((slug) => {
  const product = products.find((item) => item.slug === slug);
  if (!product) throw new Error(`Homepage product "${slug}" was not found`);
  return product;
});

export const getProductsByCategory = (categorySlug: string) =>
  products.filter((product) => product.categorySlug === categorySlug);
