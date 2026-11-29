import Image from "next/image";
import type { ProductImage } from "@/lib/product-images";

export function ProductFigure({ image, hero = false }: { image: ProductImage; hero?: boolean }) {
  return (
    <figure className={hero ? "hero-image" : "about-image"}>
      <Image src={image.src} alt={image.alt} width={hero ? 1400 : 1000} height={hero ? 1050 : 750}
        sizes={hero
          ? "(max-width: 639px) calc(100vw - 40px), (max-width: 799px) 90vw, (max-width: 1099px) calc(47.7vw - 16px), (max-width: 1466px) 45.4vw, 665px"
          : "(max-width: 639px) calc(100vw - 40px), (max-width: 799px) 90vw, (max-width: 1466px) 38vw, 560px"}
        loading={hero ? "eager" : "lazy"}
        fetchPriority={hero ? "high" : undefined} />
    </figure>
  );
}
