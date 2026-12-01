import { memo, useState } from "react";
import Link from "next/link";
import { BookOpen } from "lucide-react";
import { WhatsAppIcon } from "./brand";
import { CataloguePhoto } from "./catalogue-photo";
import type { Product, ProductPhoto } from "@/lib/catalogue";
import { productEnquiry, variantDetails } from "@/lib/catalogue-links";

function photoSizes({ width, height }: ProductPhoto) {
  // Tall photos reach the height of the 4:3 frame before they reach its width.
  const widthFraction = Math.min(1, 0.75 * width / height).toFixed(3);
  return [
    `(max-width: 639px) calc((100vw - 74px) * ${widthFraction})`,
    `(max-width: 1023px) calc((45vw - 43px) * ${widthFraction})`,
    `(max-width: 1466px) calc((25.6vw - 2px) * ${widthFraction})`,
    `${Math.ceil(374 * Number(widthFraction))}px`,
  ].join(", ");
}

export const ProductCard = memo(function ProductCard({ product, category, matchedCode, leading }: {
  product: Product;
  category: string;
  matchedCode?: string;
  leading: boolean;
}) {
  const [photoIndex, setPhotoIndex] = useState(0);
  const [selection, setSelection] = useState<{ matchedCode?: string; code: string }>();
  const selectedCode = selection && selection.matchedCode === matchedCode ? selection.code : (matchedCode ?? "");
  const { photos, variants } = product;
  const variant = variants?.length === 1
    ? variants[0]
    : variants?.find(({ code }) => code === selectedCode);
  const activePhoto = photos[photoIndex];

  return (
    <article className="product-card">
      <CataloguePhoto photo={activePhoto} sizes={photoSizes(activePhoto)} loading={leading ? "eager" : "lazy"} />
      <div className="product-details">
        <p className="product-category">{category}</p>
        <h2>{product.name}</h2>
        {product.brand && <p className="product-brand">{product.brand}</p>}
        <p className="product-description">{product.description}</p>
        {photos.length > 1 && (
          <div className="photo-options" role="group" aria-label={`Choose a ${product.name} option`}>
            {photos.map((photo, index) => (
              <button type="button" key={photo.file} aria-pressed={index === photoIndex}
                onClick={() => setPhotoIndex(index)}>{photo.option}</button>
            ))}
          </div>
        )}
        {variants?.length === 1 && variant && (
          <p className="product-specification">
            <span>Code {variant.code}</span>
            {variantDetails(variant) && <span>{variantDetails(variant)}</span>}
          </p>
        )}
        {variants && variants.length > 1 && (
          <label className="product-variant">
            Size or option
            <select aria-label={`Size or option for ${product.name}`} value={selectedCode}
              onChange={(event) => setSelection({ matchedCode, code: event.target.value })}>
              <option value="">Any option</option>
              {variants.map((option) => (
                <option key={option.code} value={option.code}>
                  {[variantDetails(option), option.code].filter(Boolean).join(" · ")}
                </option>
              ))}
            </select>
          </label>
        )}
        {product.guideHref && (
          <Link className="guide-link" href={product.guideHref}><BookOpen size={16} />Glucometer buying guide</Link>
        )}
        <a className="button button-primary product-enquiry" href={productEnquiry(product, variant, photos.length > 1 ? activePhoto.option : undefined)}
          aria-label={`Ask about availability for ${product.name} on WhatsApp`}>
          <WhatsAppIcon size={17} />Ask about availability
        </a>
      </div>
    </article>
  );
});
