import { Plus } from "lucide-react";
import { company } from "@/lib/company";

const questions = [
  ["What products does SK supply?", "We import glucometer kits, medical consumables, laboratory supplies and operating theatre supplies."],
  ["How do I get a quotation?", "Choose a product in the catalogue and select “Enquire on WhatsApp”. Add the quantity you need, or email your full list to " + company.email + "."],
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
