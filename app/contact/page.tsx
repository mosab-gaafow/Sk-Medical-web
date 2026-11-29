import type { Metadata } from "next";
import { ContactMethods } from "@/components/contact-methods";
import { RevealSection } from "@/components/reveal-section";

export const metadata: Metadata = {
  title: "Contact our Nairobi team",
  description: "Call or WhatsApp 0722 818 199, email info@skmedel.com, or get directions to SK Medical Equipment Limited at BBS Mall in Nairobi.",
};

export default function ContactPage() {
  return (
    <>
      <RevealSection className="page-masthead">
        <div className="wrap contact-lead">
          <h1>Contact our Nairobi team</h1>
          <p className="section-intro">Ask us which glucometers are available, what a kit contains, or how much compatible strips cost.</p>
        </div>
      </RevealSection>
      <RevealSection className="section-space">
        <div className="wrap contact-grid contact-page-grid">
          <div className="reading-copy">
            <h2>Make an enquiry</h2>
            <p>Already have a meter? Include the model name or send a photo of the label with your enquiry.</p>
          </div>
          <ContactMethods />
        </div>
      </RevealSection>
    </>
  );
}
