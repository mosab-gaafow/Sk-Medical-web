import companyDetails from "./company-details.json";

export const company = companyDetails;

export function whatsappLink(message: string) {
  return "https://wa.me/" + company.phoneUrl.replace("tel:+", "") + "?text=" + encodeURIComponent(message);
}

export const whatsappUrl = whatsappLink("Hello SK Medical team, I would like to ask about your medical products. Could you help me with availability and pricing?");

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
