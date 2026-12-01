import Image from "next/image";
import Link from "next/link";
import { company } from "@/lib/company";

export function Logo({ footer = false }: { footer?: boolean }) {
  return (
    <Link className="logo-link" href="/" aria-label={company.name + " home"}>
      <Image src="/images/sk-logo.webp" alt={company.name} width={650} height={104}
        sizes={footer ? "183px" : "(max-width: 639px) 181px, (max-width: 1058px) 180px, (max-width: 1388px) 17vw, 236px"}
        loading={footer ? "lazy" : "eager"} />
    </Link>
  );
}

export function WhatsAppIcon({ size = 20 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.52 3.45A11.82 11.82 0 0 0 12.08 0C5.52 0 .18 5.34.18 11.9c0 2.1.55 4.15 1.59 5.96L.08 24l6.3-1.65a11.9 11.9 0 0 0 5.69 1.45h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.23-6.17-3.46-8.45Zm-8.44 18.34h-.01a9.84 9.84 0 0 1-5.03-1.38l-.36-.22-3.74.98 1-3.65-.24-.38a9.85 9.85 0 0 1-1.51-5.24 9.9 9.9 0 0 1 9.9-9.89 9.82 9.82 0 0 1 7 2.9 9.84 9.84 0 0 1 2.9 7 9.9 9.9 0 0 1-9.91 9.88Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.44-.53.15-.17.2-.29.3-.49.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.48-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.09 4.5.71.31 1.27.5 1.7.63.72.23 1.37.2 1.88.12.58-.09 1.76-.72 2-1.42.25-.69.25-1.29.18-1.41-.08-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}
