import Link from "next/link";
import localFont from "next/font/local";
import { ArrowRight, ChevronRight, MapPin } from "lucide-react";
import { CataloguePhoto } from "@/components/catalogue-photo";
import { ContactMethods } from "@/components/contact-methods";
import { Faq } from "@/components/faq";
import { categories } from "@/lib/catalogue";
import { catalogueHref } from "@/lib/catalogue-links";

const featuredCategories = categories.filter(({ slug }) =>
  ["wound-care", "diagnostic-respiratory", "laboratory-supplies", "operating-theatre-supplies"].includes(slug)
);

const categoryPhotoSizes = [
  "(max-width: 639px) min(212px, calc(50vw - 59px))",
  "(max-width: 899px) calc(22.5vw - 43px)",
  "(max-width: 1197px) calc(22vw - 52px)",
  "212px",
].join(", ");

const featuredPhotoSizes = [
  "(max-width: 639px) min(200px, calc(50vw - 51px))",
  "(max-width: 767px) 200px",
  "(max-width: 1057px) calc(21.375vw - 26px)",
  "200px",
].join(", ");

const featuredProducts = [
  { slug: "diagnostic-respiratory", name: "Fingertip pulse oximeter" },
  { slug: "blood-glucose-monitoring", name: "Glucometer Kits" },
  { slug: "first-aid-supports", name: "Office first aid kit" },
  { slug: "laboratory-supplies", name: "Blood Collection Tubes" },
].flatMap(({ slug, name }) => {
  const product = categories.find((category) => category.slug === slug)?.products.find((item) => item.name === name);
  return product ? [{ slug, product }] : [];
});

const bricolage = localFont({
  src: "./fonts/bricolage-grotesque-latin-700.woff2",
  weight: "700",
  display: "swap",
});

export default function HomePage() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <Link className="hero-location" href="/contact"><MapPin size={16} />BBS Mall, Nairobi</Link>
            <h1 className={bricolage.className} id="hero-title">Medical equipment and consumables in Nairobi</h1>
            <p className="hero-intro">From wound dressings and first aid kits to nebulisers, glucometers, and laboratory and theatre supplies, browse our catalogue and ask our BBS Mall team about availability.</p>
            <Link className="button button-primary explore-button" href={catalogueHref()}>Browse all products<ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
          <nav className="category-directory" aria-labelledby="category-heading">
            <h2 id="category-heading">Browse by category</h2>
            <div className="featured-categories">
              {featuredCategories.map((category) => (
                <Link key={category.slug} className="featured-category" href={catalogueHref(category.slug)} aria-label={category.name}>
                  <CataloguePhoto photo={category.products[0].photos[0]} sizes={categoryPhotoSizes} />
                  <span>{category.name}<ChevronRight size={17} aria-hidden="true" /></span>
                </Link>
              ))}
            </div>
          </nav>
        </div>
      </section>
      <section className="featured-products" aria-labelledby="featured-products-title">
        <div className="wrap">
          <div className="featured-products-heading">
            <h2 id="featured-products-title">Featured products</h2>
            <Link className="text-link" href={catalogueHref()}>View all products<ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          <div className="featured-products-grid">
            {featuredProducts.map(({ slug, product }) => (
              <Link className="featured-product" key={product.name} href={catalogueHref(slug, product.name)} aria-label={product.name}>
                <CataloguePhoto photo={product.photos[0]} sizes={featuredPhotoSizes} />
                <span>{product.name}<ChevronRight size={17} aria-hidden="true" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Faq />
      <section className="contact-section section-space" aria-labelledby="contact-title">
        <div className="wrap contact-grid">
          <div className="contact-intro">
            <h2 id="contact-title">Talk to our Nairobi team</h2>
            <p className="section-intro">Tell us which products you need and the quantity of each. We can confirm availability and prepare a quotation.</p>
            <Link className="text-link" href="/contact">Contact details</Link>
          </div>
          <ContactMethods />
        </div>
      </section>
    </>
  );
}
