import { Mail, MapPin, Navigation, Phone } from "lucide-react";
import { WhatsAppIcon } from "./brand";
import { company, whatsappUrl } from "@/lib/company";

export function ContactMethods() {
  return (
    <address className="contact-methods">
      <div><Phone /><div><p className="method-label">Call</p><a aria-label={"Call " + company.phone} href={company.phoneUrl}>{company.phone}</a></div></div>
      <div><WhatsAppIcon size={22} /><div><p className="method-label">WhatsApp</p><a aria-label={"WhatsApp " + company.phone} href={whatsappUrl}>{company.phone}</a></div></div>
      <div><Mail /><div><p className="method-label">Email</p><a href={"mailto:" + company.email}>{company.email}</a></div></div>
      <div><MapPin /><div><p className="method-label">Visit</p><p>{company.location}</p><a className="directions" href={company.directionsUrl}><Navigation size={14} />Get directions</a></div></div>
    </address>
  );
}
