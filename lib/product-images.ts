// Image paths are relative to public/. Update each photo and its description together.
export type ProductImage = {
  src: string;
  alt: string;
};

export const heroImage: ProductImage = {
  src: "/images/meter-hero.webp",
  alt: "Illustration of a navy and white glucometer with a test strip, lancing pen and vial.",
};

type GuideImage = ProductImage & {
  title: string;
  caption: string;
  topic?: { heading: string; paragraphs: string[] };
};

export const guideImages: GuideImage[] = [
  {
    src: "/images/meter-model.webp",
    alt: "Illustrative handheld glucometer with a test strip inserted.",
    title: "Brands and models",
    topic: {
      heading: "Compare the exact models",
      paragraphs: [
        "Start with the brand and full model name of each meter you’re considering. Ask us for the current price and whether it covers the meter alone or a kit.",
        "If the screen or buttons matter to you, ask to see a photo of the actual model. Keep its name beside your price notes so you can check the same meter when you enquire again.",
      ],
    },
    caption: "Ask which brands and models are available and what each meter costs.",
  },
  {
    src: "/images/test-strips.webp",
    alt: "Illustration of test strips fanned out beside an open strip vial.",
    title: "Compatible test strips",
    topic: {
      heading: "Find the strips that fit",
      paragraphs: [
        "If you already own a meter, read the model name from its label. Send us that name or a clear photo so we can discuss which strips go with it.",
        "Ask for the name on the strip box, the pack size, the current pack price, and availability. Keep the box name with your meter details for your next refill enquiry.",
      ],
    },
    caption: "Check which strips fit your chosen meter, how many come in a pack, and the price of refills.",
  },
  {
    src: "/images/meter-kit.webp",
    alt: "Illustration of an open carrying case containing a meter and testing accessories.",
    title: "What’s in the kit?",
    topic: {
      heading: "Check what comes in the box",
      paragraphs: [
        "Ask for the contents of the specific kit you’re considering. Check for a lancing pen, lancets, test strips, and a carrying case, and ask how many strips or lancets are included.",
        "If an item is sold separately, ask its price before you decide. You can also check which replacement lancets fit the pen that comes with the kit.",
      ],
    },
    caption: "Ask whether the kit includes a lancing pen, lancets, test strips, or a carrying case.",
  },
  {
    src: "/images/meter-accessories.webp",
    alt: "Illustration of a lancing pen beside capped lancets.",
    title: "Replacement lancets",
    caption: "Confirm which lancets fit the lancing pen and whether replacements are available.",
  },
];

export const aboutImage: ProductImage = {
  src: "/images/meter-display.webp",
  alt: "Illustrative close-up of the screen and buttons on a blood glucose meter.",
};
