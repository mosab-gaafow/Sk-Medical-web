"use client";

import { useState } from "react";
import Link from "next/link";
import { BookOpen } from "lucide-react";
import { WhatsAppIcon } from "./brand";
import { CataloguePhoto } from "./catalogue-photo";
import type { Product } from "@/lib/catalogue";

export function ProductCard({ product, category, enquiryHref }: {
  product: Product;
  category: string;
  enquiryHref: string;
}) {
  const [photoIndex, setPhotoIndex] = useState(0);

  return (
    <article className="product-card">
      <CataloguePhoto photo={product.photos[photoIndex]}
        sizes="(max-width: 639px) calc(100vw - 72px), (max-width: 1023px) 43vw, (max-width: 1466px) 29vw, 410px" />
      <div className="product-details">
        <p className="category-label">{category}</p>
        <h2>{product.name}</h2>
        <p className="product-description">{product.description}</p>
        {product.photos.length > 1 && (
          <div className="photo-options" role="group" aria-label={`Choose a ${product.name} photo`}>
            {product.photos.map((photo, index) => (
              <button type="button" key={photo.file} aria-pressed={index === photoIndex}
                onClick={() => setPhotoIndex(index)}>{photo.option}</button>
            ))}
          </div>
        )}
        {product.guideHref && (
          <Link className="guide-link" href={product.guideHref}><BookOpen size={16} />Glucometer buying guide</Link>
        )}
        <a className="button button-primary product-enquiry" href={enquiryHref}
          aria-label={`Enquire on WhatsApp about ${product.name}`}>
          <WhatsAppIcon size={17} />Enquire on WhatsApp
        </a>
      </div>
    </article>
  );
}
