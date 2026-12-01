"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "@/lib/company";

export function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return navigation.map(({ href, label }) => {
    const active = pathname === href;
    // Request the catalogue HTML directly so its first photo can start loading during navigation.
    if (href === "/products" && !active) {
      return <a key={href} href={href} onClick={onNavigate}>{label}</a>;
    }
    return (
      <Link key={href} href={href} onNavigate={onNavigate} aria-current={active ? "page" : undefined}>
        {label}
      </Link>
    );
  });
}
