import type { ProductPhoto } from "@/lib/catalogue";
import photoVariants from "@/lib/catalogue-photo-variants.json";

const byFile: Record<string, { file: string; width: number }[]> = photoVariants;

export function CataloguePhoto({ photo, sizes, loading = "lazy" }: {
  photo: ProductPhoto;
  sizes: string;
  loading?: "eager" | "lazy";
}) {
  const variants = byFile[photo.file];
  const srcSet = variants.map(({ file, width }) => `/catalogue-photos/${file} ${width}w`).join(", ");

  return (
    <div className="product-photo">
      <img src={`/catalogue-photos/${variants[0].file}`} srcSet={srcSet} sizes={sizes}
        width={photo.width} height={photo.height} alt={photo.alt} decoding="async"
        loading={loading} fetchPriority={loading === "eager" ? "high" : undefined} />
    </div>
  );
}
