import { Plus } from "lucide-react";
import { company } from "@/lib/company";
import { catalogueDownload } from "@/lib/catalogue-links";

const questions = [
  ["What products does SK supply?", "Our catalogue covers wound care, first aid, orthopaedic supports, patient care, diagnostic and respiratory devices, glucometers, medical consumables, and laboratory and theatre supplies."],
  ["How do I check availability?", "Choose a product and any size or pack option, then select “Ask about availability” to open WhatsApp with the product details. Add the quantity you need, or email your list to " + company.email + "."],
  ["Can I download the catalogue?", <>Yes. <a className="faq-download" href={catalogueDownload} download>Download the catalogue (PDF)</a> for product photos and the listed sizes, pack quantities and codes.</>],
  ["Where can I find SK in Nairobi?", "Visit us at " + company.location + ". Call " + company.phone + " to check availability before you visit."],
] as const;

export function Faq() {
  return (
    <section className="section-space" aria-labelledby="faq-title">
      <div className="wrap faq-grid">
        <h2 id="faq-title">Common questions</h2>
        <div className="questions">
          {questions.map(([question, answer]) => (
            <details name="product-questions" key={question}>
              <summary>{question}<Plus size={20} aria-hidden="true" /></summary>
              <div className="faq-answer"><p>{answer}</p></div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
