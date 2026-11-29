import { Plus } from "lucide-react";
import { RevealSection } from "./reveal-section";

const questions = [
  ["Which brands are available?", "Ask our Nairobi team for the current brands, model names, and prices."],
  ["How do I ask about strips for my meter?", "Send us the brand and model name or a clear photo of the meter label. Ask which strips fit and what a pack costs."],
  ["What comes in a kit?", "Ask about the exact model. Check whether the box includes test strips, lancets, a lancing pen, or a case."],
  ["Where can I find SK in Nairobi?", "You’ll find us at BBS Mall, Nairobi, Kenya. Use the directions link below to open the mall in Google Maps."],
] as const;

export function Faq() {
  return (
    <RevealSection className="section-space" aria-labelledby="faq-title">
      <div className="wrap faq-grid">
        <h2 id="faq-title">Common questions</h2>
        <div className="questions">
          {questions.map(([question, answer]) => (
            <details name="glucometer-questions" key={question}>
              <summary>{question}<Plus size={20} aria-hidden="true" /></summary>
              <div className="faq-answer"><p>{answer}</p></div>
            </details>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
