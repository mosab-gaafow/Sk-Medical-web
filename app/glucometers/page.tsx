import type { Metadata } from "next";
import { BookOpen } from "lucide-react";
import { WhatsAppIcon } from "@/components/brand";
import { ProductFigure } from "@/components/product-figure";
import { RevealSection } from "@/components/reveal-section";
import { whatsappUrl } from "@/lib/company";
import { guideImages } from "@/lib/product-images";

export const metadata: Metadata = {
  title: "Glucometer buying guide",
  description: "Compare blood glucose meters, identify compatible strips, and check what each kit includes with SK Medical Equipment Limited in Nairobi.",
};

export default function GlucometersPage() {
  return (
    <>
      <RevealSection className="page-masthead" aria-labelledby="guide-title">
        <div className="wrap guide-lead">
          <div>
            <p className="eyebrow"><span />Buyer’s guide</p>
            <h1 id="guide-title">Choosing a glucometer</h1>
            <p className="section-intro">Three questions can help you compare your options. Which model is it? Which strips fit? What’s included in the price?</p>
          </div>
          <aside className="comparison-note">
            <BookOpen size={23} aria-hidden="true" />
            <h2>Comparing two kits</h2>
            <p>When comparing two kits, ask for the meter price and the price of a pack of compatible strips. Also ask how many strips come in each pack.</p>
          </aside>
        </div>
      </RevealSection>
      {guideImages.map((photo) => photo.topic && (
        <RevealSection className="guide-topic" key={photo.src} aria-label={photo.topic.heading}>
          <div className="wrap topic-grid">
            <div className="reading-copy">
              <h2>{photo.topic.heading}</h2>
              {photo.topic.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            <ProductFigure image={photo} />
          </div>
        </RevealSection>
      ))}
      <RevealSection className="guide-enquiry">
        <div className="wrap">
          <h2>Which models are available?</h2>
          <a className="button button-primary" href={whatsappUrl}><WhatsAppIcon size={18} />Ask on WhatsApp</a>
        </div>
      </RevealSection>
    </>
  );
}
