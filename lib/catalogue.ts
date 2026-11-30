import { whatsappLink } from "./company";

export type ProductPhoto = {
  file: string;
  alt: string;
  width: number;
  height: number;
  option?: string;
};

export type Product = {
  name: string;
  description: string;
  photos: [ProductPhoto, ...ProductPhoto[]];
  guideHref?: string;
};

type Category = {
  slug: string;
  name: string;
  // The first product supplies this category’s homepage photograph.
  products: [Product, ...Product[]];
};

export const glucometerKit: Product = {
  name: "Glucometer Kits",
  description: "Blood glucose meters with testing accessories. Ask which items come with your chosen kit.",
  photos: [{ file: "glucometer-kit.webp", alt: "Blood glucose meter with a lancing pen, lancets, test strips and a strip vial.", width: 680, height: 680 }],
  guideHref: "/glucometers",
};

export const categories: Category[] = [
  {
    slug: "blood-glucose-monitoring",
    name: "Blood Glucose Monitoring",
    products: [glucometerKit],
  },
  {
    slug: "medical-consumables",
    name: "Medical Consumables",
    products: [
      {
        name: "Medical Gloves",
        description: "Blue nitrile examination gloves and sterile latex surgical gloves.",
        photos: [
          { file: "powder-free-nitrile-examination-gloves.webp", alt: "Blue nitrile examination gloves beside their dispenser box.", width: 1200, height: 1200, option: "Nitrile" },
          { file: "sterile-latex-surgical-gloves.webp", alt: "A pair of pale latex surgical gloves beside their sterile packet.", width: 1500, height: 1500, option: "Sterile latex" },
        ],
      },
      {
        name: "Face Masks",
        description: "Pleated medical face masks with elastic ear loops.",
        photos: [{ file: "earloop-face-mask.webp", alt: "Blue pleated face mask with white elastic ear loops.", width: 600, height: 600 }],
      },
      {
        name: "Gauze Swabs",
        description: "Folded gauze squares for dressing and cleaning wounds.",
        photos: [{ file: "gauze-swabs.webp", alt: "Three stacks of folded white gauze swabs.", width: 447, height: 447 }],
      },
      {
        name: "Medical Paper Tape",
        description: "Adhesive paper tape for securing dressings.",
        photos: [{ file: "medical-paper-tape.webp", alt: "Rolls of white medical paper tape, one partially unrolled, beside their box.", width: 1000, height: 691 }],
      },
    ],
  },
  {
    slug: "laboratory-supplies",
    name: "Laboratory Supplies",
    products: [
      {
        name: "Blood Collection Tubes",
        description: "Purple-capped EDTA tubes and green-capped lithium heparin tubes for vacuum blood collection.",
        photos: [
          { file: "edta-blood-collection-tubes.webp", alt: "Five purple-capped vacuum blood collection tubes labelled EDTA.", width: 550, height: 550, option: "EDTA" },
          { file: "lithium-heparin-blood-collection-tubes.webp", alt: "Three green-capped blood collection tubes labelled lithium heparin.", width: 640, height: 480, option: "Lithium heparin" },
        ],
      },
      {
        name: "Specimen Containers",
        description: "Lidded containers for collecting laboratory samples, including stool containers.",
        photos: [{ file: "specimen-containers.webp", alt: "Clear specimen containers in several shapes with red, white and yellow lids.", width: 637, height: 482 }],
      },
    ],
  },
  {
    slug: "operating-theatre-supplies",
    name: "Operating Theatre Supplies",
    products: [
      {
        name: "Surgical Gowns",
        description: "Long-sleeved operating theatre gowns with fitted cuffs.",
        photos: [{ file: "surgical-gown.webp", alt: "Front and back views of a long blue surgical gown with white cuffs.", width: 1280, height: 1280 }],
      },
      {
        name: "Surgical Caps",
        description: "Bouffant-style caps with an elastic edge to cover the hair.",
        photos: [{ file: "surgical-caps.webp", alt: "A blue bouffant cap opened above a stack of folded caps.", width: 1000, height: 1000 }],
      },
      {
        name: "Shoe Covers",
        description: "Disposable overshoes that slip over footwear for use in theatre.",
        photos: [{ file: "shoe-covers.webp", alt: "Blue shoe covers worn over footwear, showing the top and sole.", width: 300, height: 300 }],
      },
      {
        name: "Surgical Drape Packs",
        description: "Packs of folded surgical drapes for use during theatre procedures.",
        photos: [{ file: "surgical-drape-pack.webp", alt: "Blue folded surgical drapes and adhesive strips laid out together.", width: 554, height: 554 }],
      },
      {
        name: "Instrument Table Covers",
        description: "A cover that drapes over an instrument table during theatre preparation.",
        photos: [{ file: "instrument-table-cover.webp", alt: "A clear instrument table cover draped over a blue-covered surface.", width: 1080, height: 1080 }],
      },
    ],
  },
];

export function catalogueHref(category?: Category) {
  return category ? `/products?category=${category.slug}` : "/products";
}

export function productEnquiry(product: Product) {
  return whatsappLink(`Hello SK Medical, I’m interested in ${product.name}. Could you share the available options and prices?`);
}
