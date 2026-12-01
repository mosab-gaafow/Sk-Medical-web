import type { Metadata } from "next";
import { BookOpen } from "lucide-react";
import { WhatsAppIcon } from "@/components/brand";
import { glucometerKit } from "@/lib/catalogue";
import { productEnquiry } from "@/lib/catalogue-links";

export const metadata: Metadata = {
  title: "Glucometer buying guide",
  description: "Compare blood glucose meters, identify compatible strips, and check what each kit includes with SK Medical Equipment Limited in Nairobi.",
};

const topics = [
  {
    heading: "Compare the exact models",
    paragraphs: [
      "Start with the brand and full model name of each meter you’re considering. Ask us for the current price and whether it covers the meter alone or a kit.",
      "If the screen or buttons matter to you, ask to see a photo of the actual model. Keep its name beside your price notes so you can check the same meter when you enquire again.",
    ],
  },
  {
    heading: "Find the strips that fit",
    paragraphs: [
      "If you already own a meter, read the model name from its label. Send us that name or a clear photo so we can discuss which strips go with it.",
      "Ask for the name on the strip box, the pack size, the current pack price, and availability. Keep the box name with your meter details for your next refill enquiry.",
    ],
  },
  {
    heading: "Check what comes in the box",
    paragraphs: [
      "Ask for the contents of the specific kit you’re considering. Check for a lancing pen, lancets, test strips, and a carrying case, and ask how many strips or lancets are included.",
      "If an item is sold separately, ask its price before you decide. You can also check which replacement lancets fit the pen that comes with the kit.",
    ],
  },
];

export default function GlucometersPage() {
  return (
    <>
      <header className="page-masthead">
        <div className="wrap guide-lead">
          <div>
            <h1>Choosing a glucometer</h1>
            <p className="section-intro">Three questions can help you compare your options. Which model is it? Which strips fit? What’s included in the price?</p>
          </div>
          <aside className="comparison-note">
            <BookOpen size={23} aria-hidden="true" />
            <h2>Comparing two kits</h2>
            <p>When comparing two kits, ask for the meter price and the price of a pack of compatible strips. Also ask how many strips come in each pack.</p>
          </aside>
        </div>
      </header>
      <div className="wrap">
        {topics.map((topic) => (
          <section className="topic-grid" key={topic.heading}>
            <h2>{topic.heading}</h2>
            <div className="reading-copy">
              {topic.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </section>
        ))}
      </div>
      <section className="guide-enquiry">
        <div className="wrap">
          <h2>Which models are available?</h2>
          <a className="button button-primary" href={productEnquiry(glucometerKit)}><WhatsAppIcon size={18} />Ask about availability</a>
        </div>
      </section>
    </>
  );
}
