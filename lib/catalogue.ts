import catalogueData from "./catalogue-data.json";

export type ProductPhoto = {
  file: string;
  alt: string;
  width: number;
  height: number;
  option?: string;
};

export type ProductVariant = {
  code: string;
  size?: string;
  colour?: string;
  pack?: string;
};

export type Product = {
  name: string;
  description: string;
  photos: ProductPhoto[];
  brand?: string;
  sourcePage?: number;
  sourceNote?: string;
  variants?: ProductVariant[];
  guideHref?: string;
};

export type Category = {
  slug: string;
  name: string;
  products: Product[];
};

export const categories: Category[] = catalogueData;

export const glucometerKit = categories.find(({ slug }) => slug === "blood-glucose-monitoring")!.products[0];
