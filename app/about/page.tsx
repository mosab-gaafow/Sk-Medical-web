import type { Metadata } from "next";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { company } from "@/lib/company";

export const metadata: Metadata = {
  title: "About our Nairobi medical equipment company",
  description: "Explore SK Medical Equipment Limited’s range of wound care, first aid, diagnostic devices, patient care, and laboratory and theatre supplies in Nairobi.",
};

export default function AboutPage() {
  return (
    <>
      <header className="page-masthead">
        <div className="wrap reading-copy">
          <h1>About SK Medical Equipment Limited</h1>
          <p>SK Medical Equipment Limited is based at BBS Mall in Nairobi, Kenya. Our catalogue includes wound dressings, first aid kits, orthopaedic supports, patient care equipment, glucometers, diagnostic and respiratory devices, and supplies for laboratories and operating theatres.</p>
        </div>
      </header>
      <section className="section-space">
        <div className="wrap profile-body">
          <div className="reading-copy">
            <h2>Ask about availability</h2>
            <p>Open the product catalogue and choose the size or option you need. Select “Ask about availability” to send an enquiry on WhatsApp, and add the quantity you need. You can also email or WhatsApp us a list of items.</p>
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
