import Image from "next/image";
import type { ProductPhoto } from "@/lib/catalogue";

export function CataloguePhoto({ photo, sizes, loading = "lazy" }: {
  photo: ProductPhoto;
  sizes: string;
  loading?: "eager" | "lazy";
}) {
  return (
    <div className="product-photo">
      <Image src={`/images/${photo.file}`} alt={photo.alt}
        width={photo.width} height={photo.height} sizes={sizes} loading={loading}
        style={{ maxWidth: photo.width, maxHeight: photo.height }} />
    </div>
  );
}
