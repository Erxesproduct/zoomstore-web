import catalogJson from "@/data/catalog.json";
import type { Brand, CatalogData, Category, Product, ProductVideo } from "./types";

export const CATALOG = catalogJson as CatalogData;

export const CATEGORY_IDS = {
  DJI_PRODUCTS: 228062,
  DJI_DRONE: 228084,
  DJI_POCKET: 228083,
  DJI_OSMO_360: 265576,
  DJI_MIC: 228081,
  DJI_OSMO_ACTION: 228080,
  DJI_OSMO_NANO: 265575,
  DJI_OSMO_MOBILE: 228082,
  DJI_RONIN: 228079,
  DJI_OTHER: 228070,
  DJI_ACCESSORIES: 150950,
  DRONE_ADDONS: 228061,
  PROTECTIVE_CASES: 228060,
  DRONE_EXTRA: 136633,
  VIDEO_LIGHTS: 119775,
  CAMERA_LENS_GEAR: 119777,
  STUDIO_GEAR: 119779,
  OTHER_GEAR: 177160,
} as const;

export function getAllProducts(): Product[] {
  return CATALOG.products;
}

export function getAllCategories(): Category[] {
  return CATALOG.categories;
}

export function getAllBrands(): Brand[] {
  return CATALOG.brands;
}

export function getAllVideos(): ProductVideo[] {
  return CATALOG.videos;
}

export function getProductById(id: number): Product | undefined {
  return CATALOG.products.find((p) => p.id === id);
}

export function getProductsByCategory(categoryId: number): Product[] {
  return CATALOG.products.filter((p) => p.categoryIds.includes(categoryId));
}

export function getProductsByWorld(world: string): Product[] {
  return CATALOG.products.filter((p) => p.worlds.includes(world));
}

export function getProductsByPurpose(purpose: string): Product[] {
  return CATALOG.products.filter((p) => p.inStock && p.purposes.includes(purpose));
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameCategory = CATALOG.products.filter(
    (p) =>
      p.id !== product.id &&
      p.inStock &&
      (p.primaryCategoryId === product.primaryCategoryId ||
        p.categoryIds.some((cid) => product.categoryIds.includes(cid)))
  );
  const fallback = CATALOG.products.filter(
    (p) => p.id !== product.id && p.inStock && !sameCategory.some((s) => s.id === p.id)
  );
  return [...sameCategory, ...fallback].slice(0, limit);
}
