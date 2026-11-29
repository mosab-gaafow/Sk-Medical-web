import Link from "next/link";
import localFont from "next/font/local";
import { BookOpen, MapPin } from "lucide-react";
import { WhatsAppIcon } from "@/components/brand";
import { ContactMethods } from "@/components/contact-methods";
import { Faq } from "@/components/faq";
import { Guide } from "@/components/guide";
import { ProductFigure } from "@/components/product-figure";
import { RevealSection } from "@/components/reveal-section";
import { whatsappUrl } from "@/lib/company";
import { aboutImage, heroImage } from "@/lib/product-images";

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
            <p className="location-tag"><MapPin size={16} />BBS Mall, Nairobi</p>
            <h1 className={bricolage.className} id="hero-title">Your Nairobi source for glucometers</h1>
            <p className="hero-intro">SK Medical Equipment Limited imports blood glucose meters from multiple brands. Speak with our team at BBS Mall about the models available, what each kit includes, and current prices.</p>
            <div className="hero-actions flex flex-wrap items-center gap-3">
              <Link className="button button-primary" href="/glucometers"><BookOpen size={18} />Explore glucometers</Link>
              <a className="button button-secondary" href={whatsappUrl}><WhatsAppIcon size={18} />Ask on WhatsApp</a>
            </div>
          </div>
          <ProductFigure image={heroImage} hero />
        </div>
      </section>
      <RevealSection className="section-space company-intro" aria-labelledby="meet-title">
        <div className="wrap about-grid">
          <div className="about-copy">
            <h2 id="meet-title">Meet SK Medical Equipment Limited</h2>
            <p>We are a medical equipment importer based at BBS Mall in Nairobi, Kenya. Our focus is on glucometers. We import meters from different brands and help buyers understand what comes with each model before they choose one.</p>
            <p>If you already have a meter, send us the brand and model name so we can discuss compatible test strips. If you are buying your first one, ask us to explain what comes in the box and how much replacement strips cost. You can reach our Nairobi team by phone, email, or WhatsApp.</p>
            <Link className="text-link" href="/about">More about SK</Link>
          </div>
          <ProductFigure image={aboutImage} />
        </div>
      </RevealSection>
      <Guide />
      <Faq />
      <RevealSection className="contact-section section-space" aria-labelledby="contact-title">
        <div className="wrap contact-grid">
          <div className="contact-intro">
            <h2 id="contact-title">Talk to our Nairobi team</h2>
            <p className="section-intro">Get current prices and availability for the glucometer you’re interested in.</p>
            <Link className="text-link" href="/contact">Contact details</Link>
          </div>
          <ContactMethods />
        </div>
      </RevealSection>
    </>
  );
}
