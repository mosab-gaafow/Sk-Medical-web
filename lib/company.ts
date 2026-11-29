export const company = {
  name: "SK Medical Equipment Limited",
  phone: "0722 818 199",
  phoneUrl: "tel:+254722818199",
  email: "info@skmedel.com",
  location: "BBS Mall, Nairobi, Kenya",
  directionsUrl: "https://www.google.com/maps/search/?api=1&query=BBS%20Mall%2C%20Nairobi%2C%20Kenya",
};

const enquiry = "Hello SK Medical Equipment, which glucometer brands and models are available, and what are their prices?";
export const whatsappUrl = "https://wa.me/254722818199?text=" + encodeURIComponent(enquiry);

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/glucometers", label: "Glucometers" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
