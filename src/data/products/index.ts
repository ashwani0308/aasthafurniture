import { bedroomProducts } from "./bedroom";
import { doorWindowProducts } from "./door-window";
import { livingRoomProducts } from "./living-room";
import { storageProducts } from "./storage";
import type { Product } from "./types";

export type { Product } from "./types";

export const products: Product[] = [
  ...bedroomProducts,
  ...livingRoomProducts,
  ...doorWindowProducts,
  ...storageProducts,
];

export const productCategories = Array.from(
  new Map(
    products.map((product) => [
      product.categorySlug,
      { slug: product.categorySlug, title: product.categoryName },
    ]),
  ).values(),
);

const firstProductPerCategory = productCategories.map((category) => {
  const product = products.find(
    (item) => item.categorySlug === category.slug,
  );
  if (!product) {
    throw new Error(`Product category "${category.slug}" has no products`);
  }
  return product;
});

export const homepageRecentProducts = [
  ...firstProductPerCategory,
  ...products.filter((product) => !firstProductPerCategory.includes(product)),
].slice(0, 4);

export const getProductsByCategory = (categorySlug: string) =>
  products.filter((product) => product.categorySlug === categorySlug);
