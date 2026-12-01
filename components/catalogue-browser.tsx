"use client";

import { useEffect, useEffectEvent, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import type { Category } from "@/lib/catalogue";
import { catalogueHref } from "@/lib/catalogue-links";
import { findProducts, indexCatalogue, readCatalogueFilters, type CatalogueFilters } from "@/lib/catalogue-search";

export function CatalogueBrowser({ categories, initialFilters }: {
  categories: Category[];
  initialFilters: CatalogueFilters;
}) {
  const [filters, setFilters] = useState(initialFilters);
  const currentFilters = useRef(initialFilters);
  const input = useRef<HTMLInputElement>(null);
  const searchEntry = useRef(false);
  const urlParams = useSearchParams();
  const index = useMemo(() => indexCatalogue(categories), [categories]);
  const products = findProducts(index, filters);
  const searchTerm = filters.query.trim();
  const hasFilters = Boolean(filters.category || searchTerm);

  const restoreFromUrl = useEffectEvent((fromHistory = false) => {
    const next = readCatalogueFilters(new URLSearchParams(window.location.search), categories);
    const current = currentFilters.current;
    if (!fromHistory && next.category === current.category && next.query === current.query.trim()) return;
    searchEntry.current = false;
    currentFilters.current = next;
    setFilters(next);
  });

  useEffect(() => {
    restoreFromUrl();
  }, [urlParams]);

  useEffect(() => {
    function onPopState() { restoreFromUrl(true); }
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  function updateFilters(next: CatalogueFilters, editing = false) {
    const previous = currentFilters.current;
    currentFilters.current = next;
    setFilters(next);
    const href = catalogueHref(next.category, next.query);
    if (!editing) searchEntry.current = false;
    if (href === catalogueHref(previous.category, previous.query)) return;

    // Save one entry for a search session and update that entry as typing continues.
    if (editing && searchEntry.current) window.history.replaceState(null, "", href);
    else window.history.pushState(null, "", href);
    searchEntry.current = editing;
  }

  function resetFilters() {
    updateFilters({ category: "", query: "" });
    input.current?.focus();
  }

  return (
    <div className="wrap catalogue">
      <div className="catalogue-toolbar" role="search" aria-label="Product catalogue">
        <div className="catalogue-control">
          <label htmlFor="catalogue-query">Search products</label>
          <div className="catalogue-search-field">
            <Search className="catalogue-search-icon" size={18} aria-hidden="true" />
            <input ref={input} id="catalogue-query" type="search" autoComplete="off"
              placeholder="Search by name, brand or product code" value={filters.query}
              onChange={(event) => updateFilters({ ...filters, query: event.target.value }, true)}
              onBlur={() => { searchEntry.current = false; }} />
            {filters.query && (
              <button type="button" className="catalogue-clear" aria-label="Clear search" title="Clear search"
                onClick={() => {
                  updateFilters({ ...filters, query: "" });
                  input.current?.focus();
                }}>
                <X size={18} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
        <div className="catalogue-control">
          <label htmlFor="catalogue-category">Category</label>
          <select id="catalogue-category" value={filters.category}
            onChange={(event) => updateFilters({ ...filters, category: event.target.value })}>
            <option value="">All categories</option>
            {categories.map(({ slug, name }) => <option key={slug} value={slug}>{name}</option>)}
          </select>
        </div>
      </div>
      <div className="catalogue-results-bar">
        <p className="result-count" role="status">{products.length} {products.length === 1 ? "product" : "products"}</p>
        {hasFilters && products.length > 0 && <button className="catalogue-reset" type="button" onClick={resetFilters}>Reset filters</button>}
      </div>
      {products.length ? (
        <div className="product-grid">
          {products.map(({ product, category, matchedCode }, index) => (
            <ProductCard key={product.name} product={product} category={category} matchedCode={matchedCode} leading={index === 0} />
          ))}
        </div>
      ) : (
        <div className="catalogue-empty">
          <h2>{searchTerm ? <>No products found for <span>“{searchTerm}”</span></> : "No products found in this category"}</h2>
          <button className="button button-primary" type="button" onClick={resetFilters}>Reset filters</button>
        </div>
      )}
    </div>
  );
}
