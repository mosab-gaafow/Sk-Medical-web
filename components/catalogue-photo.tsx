import Image from "next/image";
import type { ProductPhoto } from "@/lib/catalogue";

export function CataloguePhoto({ photo, sizes, loading = "lazy" }: {
  photo: ProductPhoto;
  sizes: string;
  loading?: "eager" | "lazy";
}) {
  return (
    <div className="product-photo">
      <Image src={`/images/${photo.file}`} alt={photo.alt} fill
        sizes={sizes} loading={loading} fetchPriority={loading === "eager" ? "high" : undefined} />
    </div>
  );
}
