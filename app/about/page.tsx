import type { Metadata } from "next";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { company } from "@/lib/company";

export const metadata: Metadata = {
  title: "About our Nairobi medical equipment company",
  description: "SK Medical Equipment Limited imports glucometers, medical consumables, laboratory supplies and operating theatre supplies at BBS Mall in Nairobi, Kenya.",
};

export default function AboutPage() {
  return (
    <>
      <header className="page-masthead">
        <div className="wrap reading-copy">
          <h1>About SK Medical Equipment Limited</h1>
          <p>We import glucometers, medical consumables, laboratory supplies and operating theatre supplies. Our team is based at BBS Mall in Nairobi, Kenya.</p>
        </div>
      </header>
      <section className="section-space">
        <div className="wrap profile-body">
          <div className="reading-copy">
            <h2>Request a quotation</h2>
            <p>Browse the catalogue and select “Enquire on WhatsApp” on the product you need. Include your quantity and any preferred sizes. For several items, send us your list by email or WhatsApp.</p>
            <Link className="text-link" href="/products">Explore products</Link>
          </div>
          <div className="location-panel">
            <MapPin size={25} aria-hidden="true" />
            <h2>Visit SK in Nairobi</h2>
            <p>{company.location}. Contact us before your visit to check availability.</p>
            <div className="location-links">
              <Link className="text-link" href="/contact">Contact our team</Link>
              <a className="text-link" href={company.directionsUrl}>Get directions</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
