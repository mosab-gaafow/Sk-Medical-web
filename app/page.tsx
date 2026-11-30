import Link from "next/link";
import localFont from "next/font/local";
import { ArrowRight, ChevronRight, MapPin } from "lucide-react";
import { CataloguePhoto } from "@/components/catalogue-photo";
import { ContactMethods } from "@/components/contact-methods";
import { Faq } from "@/components/faq";
import { categories, catalogueHref } from "@/lib/catalogue";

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
            <p className="hero-intro">SK Medical Equipment Limited is based at BBS Mall in Nairobi, Kenya. We import glucometers, medical consumables, laboratory supplies, and operating theatre supplies. Explore our products or contact our team for current prices and availability.</p>
            <Link className="button button-primary explore-button" href="/products">Explore products<ArrowRight size={17} /></Link>
          </div>
          <nav className="category-directory" aria-labelledby="category-heading">
            <h2 id="category-heading">Browse by category</h2>
            <div className="featured-categories">
              {categories.map((category) => (
                <Link key={category.slug} className="featured-category" href={catalogueHref(category)} aria-label={category.name}>
                  <CataloguePhoto photo={category.products[0].photos[0]}
                    sizes="(max-width: 639px) 40vw, (max-width: 899px) 24vw, (max-width: 1466px) 20vw, 280px" />
                  <span>{category.name}<ChevronRight size={17} aria-hidden="true" /></span>
                </Link>
              ))}
            </div>
          </nav>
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
