export const company = {
  name: "SK Medical Equipment Limited",
  phone: "0722 818 199",
  phoneUrl: "tel:+254722818199",
  email: "info@skmedel.com",
  location: "BBS Mall, Nairobi, Kenya",
  directionsUrl: "https://www.google.com/maps/search/?api=1&query=BBS%20Mall%2C%20Nairobi%2C%20Kenya",
};

export function whatsappLink(message: string) {
  return "https://wa.me/254722818199?text=" + encodeURIComponent(message);
}

export const whatsappUrl = whatsappLink("Hello SK Medical, I’d like to enquire about your medical equipment and consumables. Could you share current prices and availability?");

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
