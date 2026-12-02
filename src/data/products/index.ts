import { bedroomProducts } from "./bedroom";
import { diningRoomProducts } from "./dining-room";
import { doorWindowProducts } from "./door-window";
import { livingRoomProducts } from "./living-room";
import { officeProducts } from "./office";
import { outdoorFurnitureProducts } from "./outdoor-furniture";
import { poojaMandapProducts } from "./pooja-mandap";
import { storageProducts } from "./storage";
import type { Product } from "./types";

export type { Product } from "./types";

export const products: Product[] = [
  ...bedroomProducts,
  ...diningRoomProducts,
  ...livingRoomProducts,
  ...doorWindowProducts,
  ...officeProducts,
  ...outdoorFurnitureProducts,
  ...storageProducts,
  ...poojaMandapProducts,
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
  "living-room-sofa-sets",
  "dining-room-6-seater-dining-sets",
  "door-window-wooden-doors-and-windows",
  "pooja-mandap-pooja-mandaps",
  "office-office-furniture",
];

export const homepageRecentProducts = homepageProductSlugs.map((slug) => {
  const product = products.find((item) => item.slug === slug);
  if (!product) throw new Error(`Homepage product "${slug}" was not found`);
  return product;
});

export const getProductsByCategory = (categorySlug: string) =>
  products.filter((product) => product.categorySlug === categorySlug);
