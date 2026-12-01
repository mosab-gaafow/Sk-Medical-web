import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Logo, WhatsAppIcon } from "@/components/brand";
import { Header } from "@/components/header";
import { NavLinks } from "@/components/nav-links";
import { whatsappUrl } from "@/lib/company";
import "./globals.css";

const dmSans = localFont({
  src: "./fonts/dm-sans-latin-400-750.woff2",
  variable: "--font-dm-sans",
  weight: "400 750",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Medical equipment and consumables in Nairobi | SK Medical Equipment Limited", template: "%s | SK Medical Equipment Limited" },
  description: "Browse wound care, first aid, patient care, diagnostic devices, glucometers, and laboratory and theatre supplies. Ask SK Medical Equipment Limited in Nairobi about availability.",
};

export const viewport: Viewport = {
  themeColor: "#0C5776",
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-KE" className={dmSans.variable}>
      <body>
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <Header />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <div className="chat-dock">
          <a className="floating-whatsapp" href={whatsappUrl} aria-label="Chat on WhatsApp">
            <WhatsAppIcon size={23} /><span>Chat on WhatsApp</span>
          </a>
        </div>
        <footer className="footer-base">
          <div className="wrap footer-inner">
            <Logo footer />
            <nav className="flex flex-wrap" aria-label="Footer navigation"><NavLinks /></nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
