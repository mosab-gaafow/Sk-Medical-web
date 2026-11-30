import type { Metadata } from "next";
import { ContactMethods } from "@/components/contact-methods";

export const metadata: Metadata = {
  title: "Contact our Nairobi team",
  description: "For medical equipment and consumables quotations, call or WhatsApp 0722 818 199, email info@skmedel.com, or visit SK at BBS Mall in Nairobi, Kenya.",
};

export default function ContactPage() {
  return (
    <>
      <header className="page-masthead">
        <div className="wrap">
          <h1>Contact our Nairobi team</h1>
          <p className="section-intro">Get current prices and availability for medical equipment and consumables, or find us at BBS Mall.</p>
        </div>
      </header>
      <section className="section-space">
        <div className="wrap contact-grid">
          <div className="reading-copy">
            <h2>Ask for a quotation</h2>
            <p>Send the product names and quantities you need by WhatsApp or email. Include a preferred size or model if you have one.</p>
          </div>
          <ContactMethods />
        </div>
      </section>
    </>
  );
}
