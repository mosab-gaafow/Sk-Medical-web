import type { Metadata } from "next";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { ProductFigure } from "@/components/product-figure";
import { RevealSection } from "@/components/reveal-section";
import { aboutImage } from "@/lib/product-images";
import { company } from "@/lib/company";

export const metadata: Metadata = {
  title: "About us",
  description: "Meet the team at SK Medical Equipment Limited. We import glucometers from multiple brands and answer buying enquiries at BBS Mall in Nairobi, Kenya.",
};

export default function AboutPage() {
  return (
    <>
      <RevealSection className="page-masthead">
        <div className="wrap profile-lead">
          <div className="reading-copy">
            <p className="eyebrow"><span />About SK</p>
            <h1>Our focus is glucometers</h1>
            <p>At SK Medical Equipment Limited, we import blood glucose meters from multiple brands. When you contact us, we start with the model you’re asking about. That name helps us discuss the meter, the strips it takes, and what you would be paying for.</p>
          </div>
          <ProductFigure image={aboutImage} />
        </div>
      </RevealSection>
      <RevealSection className="section-space">
        <div className="wrap profile-body">
          <div className="reading-copy">
            <h2>How we help you choose</h2>
            <p>Buying your first meter? We can talk through a kit with you, item by item. Ask us which accessories are included and which you would need to buy separately.</p>
            <p>If you’re replacing a meter or looking for strips, tell us what you already use. We can discuss compatibility, pack sizes, and current prices with the model name in hand.</p>
            <Link className="text-link" href="/glucometers">Read our glucometer buying guide</Link>
          </div>
          <div className="location-panel">
            <MapPin size={25} aria-hidden="true" />
            <h2>Our Nairobi location</h2>
            <p>You’ll find us at BBS Mall in Nairobi, Kenya. Call, email, or message us before a visit if you’d like to check a particular model.</p>
            <div className="location-links">
              <Link className="text-link" href="/contact">Contact our team</Link>
              <a className="text-link" href={company.directionsUrl}>Get directions</a>
            </div>
          </div>
        </div>
      </RevealSection>
    </>
  );
}
