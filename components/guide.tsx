"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { RevealSection } from "./reveal-section";
import { ArrowLeft, ArrowRight, Info } from "lucide-react";
import { guideImages } from "@/lib/product-images";

export function Guide() {
  const track = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const element = track.current;
    if (!element) return;
    function update() {
      if (!element) return;
      const start = element.scrollLeft < 2;
      const end = element.scrollLeft + element.clientWidth >= element.scrollWidth - 2;
      setEdges((old) => old.start === start && old.end === end ? old : { start, end });
    }
    const observer = new ResizeObserver(update);
    observer.observe(element);
    element.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      observer.disconnect();
      element.removeEventListener("scroll", update);
    };
  }, []);

  function move(direction: number) {
    const element = track.current;
    if (!element) return;
    const cards = Array.from(element.children) as HTMLElement[];
    const positions = cards.map((card) => card.offsetLeft);
    const next = direction > 0
      ? positions.find((offset) => offset > element.scrollLeft + 2)
      : positions.filter((offset) => offset < element.scrollLeft - 2).at(-1);
    element.scrollTo({ left: next ?? (direction > 0 ? element.scrollWidth : 0) });
  }

  return (
    <RevealSection className="guide section-space" aria-labelledby="guide-title">
      <div className="wrap">
        <div className="guide-heading">
          <div>
            <p className="eyebrow"><span />Buyer’s guide</p>
            <h2 id="guide-title">Explore glucometers</h2>
            <p className="section-intro">What to ask about when choosing a blood glucose meter.</p>
          </div>
          <div className="gallery-controls" aria-label="Browse the buyer’s guide">
            <button aria-label="Previous guide image" aria-controls="guide-images" disabled={edges.start} onClick={() => move(-1)}><ArrowLeft size={20} /></button>
            <button aria-label="Next guide image" aria-controls="guide-images" disabled={edges.end} onClick={() => move(1)}><ArrowRight size={20} /></button>
          </div>
        </div>
        <ul className="gallery" id="guide-images" ref={track} tabIndex={0} aria-label="Glucometer buyer’s guide">
          {guideImages.map((photo) => (
            <li key={photo.src}>
              <figure>
                <div className="card-image">
                  <Image src={photo.src} alt={photo.alt} fill loading="lazy"
                    sizes="(max-width: 639px) calc(89vw - 36px), (max-width: 999px) calc(45vw - 12px), (max-width: 1466px) calc(30vw - 16px), 424px" />
                </div>
                <figcaption>
                  <h3>{photo.title}</h3>
                  <p>{photo.caption}</p>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <p className="image-note"><Info size={16} />Images are illustrative. Ask our team which models are currently available.</p>
        <Link className="text-link" href="/glucometers">Read the buying guide</Link>
      </div>
    </RevealSection>
  );
}
