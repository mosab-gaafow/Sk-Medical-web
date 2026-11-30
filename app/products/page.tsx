import type { Metadata } from "next";
import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { categories, catalogueHref, productEnquiry } from "@/lib/catalogue";

export const metadata: Metadata = {
  title: "Medical equipment and consumables catalogue",
  description: "Browse glucometer kits, medical consumables, laboratory supplies and operating theatre supplies. Ask SK Medical in Nairobi for a quotation.",
};

export default async function ProductsPage({ searchParams }: PageProps<"/products">) {
  const { category } = await searchParams;
  const selected = categories.find(({ slug }) => slug === category);
  const visibleCategories = selected ? [selected] : categories;
  const count = visibleCategories.reduce((total, group) => total + group.products.length, 0);

  return (
    <>
      <header className="page-masthead">
        <div className="wrap">
          <h1>Product catalogue</h1>
          <p className="section-intro">Choose a product to ask our Nairobi team about options, prices and availability.</p>
        </div>
      </header>
      <div className="wrap catalogue">
        <nav className="category-filters" aria-label="Filter products by category">
          <Link href={catalogueHref()} scroll={false} aria-current={!selected ? "true" : undefined}>All products</Link>
          {categories.map((group) => (
            <Link key={group.slug} href={catalogueHref(group)} scroll={false}
              aria-current={group === selected ? "true" : undefined}>{group.name}</Link>
          ))}
        </nav>
        <p className="result-count" role="status">{count} {count === 1 ? "product" : "products"}</p>
        <div className="product-grid">
          {visibleCategories.flatMap((group) => group.products.map((product) => (
            <ProductCard key={product.name} product={product} category={group.name} enquiryHref={productEnquiry(product)} />
          )))}
        </div>
      </div>
    </>
  );
}
