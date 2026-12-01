import type { Metadata } from "next";
import { Download } from "lucide-react";
import { CatalogueBrowser } from "@/components/catalogue-browser";
import { categories } from "@/lib/catalogue";
import { catalogueDownload } from "@/lib/catalogue-links";
import { readCatalogueFilters } from "@/lib/catalogue-search";

export const metadata: Metadata = {
  title: "Medical equipment and consumables catalogue",
  description: "Browse wound care, diagnostic and respiratory devices, first aid, patient care, glucometers, and supplies for laboratories and operating theatres.",
};

export default async function ProductsPage({ searchParams }: PageProps<"/products">) {
  const params = await searchParams;
  const filters = readCatalogueFilters({
    get: (key) => {
      const value = params[key];
      return Array.isArray(value) ? (value[0] ?? null) : (value ?? null);
    },
  }, categories);

  return (
    <>
      <header className="page-masthead catalogue-masthead">
        <div className="wrap catalogue-heading">
          <h1>Product catalogue</h1>
          <a className="button button-download" href={catalogueDownload} download>
            <Download size={18} aria-hidden="true" />Download catalogue (PDF)
          </a>
        </div>
      </header>
      <CatalogueBrowser categories={categories} initialFilters={filters} />
    </>
  );
}
