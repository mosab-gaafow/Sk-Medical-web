import type { Category } from "./catalogue";

export type CatalogueFilters = {
  category: string;
  query: string;
};

const aliases: Readonly<Record<string, readonly string[]>> = {
  "Blood Collection Tubes": ["vacuum tubes", "vacuum blood tubes"],
  "Specimen Containers": ["stool containers", "sample pots"],
  "Glucometer Kits": ["blood glucose meters", "blood sugar monitors"],
  "Compact digital blood pressure monitor": ["bp monitor"],
  "Fabric plasters": ["fabric bandages"],
};

function normalizeText(value: string) {
  return value.toLowerCase().replace(/[\s\p{Pd}]+/gu, " ").replaceAll("×", "x").trim();
}

function normalizeCode(value: string) {
  return value.toLowerCase().replace(/[\s\p{Pd}]/gu, "");
}

export function readCatalogueFilters(
  params: Pick<URLSearchParams, "get">,
  categories: readonly Pick<Category, "slug">[],
): CatalogueFilters {
  const category = params.get("category");
  return {
    category: categories.find(({ slug }) => slug === category)?.slug ?? "",
    query: params.get("q")?.trim() ?? "",
  };
}

export function indexCatalogue(categories: readonly Category[]) {
  return categories.flatMap(({ slug, name, products }) => products.map((product) => {
    const alternateNames = aliases[product.name] ?? [];
    const variants = product.variants ?? [];
    return {
      product,
      category: name,
      slug,
      name: normalizeText(product.name),
      aliases: alternateNames.map(normalizeText),
      codes: variants.map(({ code }) => ({ code, normalized: normalizeCode(code) })),
      text: normalizeText([
        product.name,
        product.brand,
        name,
        slug,
        ...alternateNames,
        ...product.photos.map(({ option }) => option),
        ...variants.flatMap(({ size, colour, pack, code }) => [size, colour, pack, normalizeCode(code)]),
      ].join(" ")),
    };
  }));
}

export function findProducts(index: ReturnType<typeof indexCatalogue>, filters: CatalogueFilters) {
  const query = normalizeText(filters.query);
  const code = normalizeCode(filters.query);
  const words = query.split(" ");
  const matches = [];
  for (const entry of index) {
    if (filters.category && filters.category !== entry.slug) continue;
    const matchedCode = code ? entry.codes.find(({ normalized }) => normalized === code)?.code : undefined;
    let rank;
    if (!query || matchedCode) rank = 0;
    else if (entry.name === query) rank = 1;
    else if (entry.name.includes(query) || entry.aliases.includes(query)) rank = 2;
    else if (entry.codes.some(({ normalized }) => normalized.startsWith(code)) ||
      words.every((word) => entry.text.includes(word))) rank = 3;
    else continue;

    matches.push({ product: entry.product, category: entry.category, matchedCode, rank });
  }
  return matches.sort((first, second) => first.rank - second.rank);
}
