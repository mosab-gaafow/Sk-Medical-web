import type { Product, ProductVariant } from "./catalogue";
import { whatsappLink } from "./company";

export const catalogueDownload = "/sk-medical-equipment-catalogue.pdf";

export function catalogueHref(categorySlug = "", query = "") {
  const params = new URLSearchParams();
  if (categorySlug) params.set("category", categorySlug);
  if (query.trim()) params.set("q", query.trim());
  const search = params.toString();
  return search ? `/products?${search}` : "/products";
}

export function variantDetails(variant: ProductVariant) {
  return [variant.colour, variant.size, variant.pack].filter(Boolean).join(" · ");
}

export function productEnquiry(product: Product, variant?: ProductVariant, photoOption?: string) {
  const variantLabel = variant ? variantDetails(variant) : photoOption;
  const lines = [
    "Hello SK Medical team,",
    "",
    "I would like to enquire about the following product.",
    "",
    `Product: ${product.name}`,
  ];
  if (variantLabel) lines.push(`Variant: ${variantLabel}`);
  if (variant?.code) lines.push(`Product code: ${variant.code}`);
  lines.push("", "Could you confirm availability and share the price?", "", "Thank you.");
  return whatsappLink(lines.join("\n"));
}
