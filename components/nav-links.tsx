"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "@/lib/company";

export function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return navigation.map(({ href, label }) => (
    <Link key={href} href={href} onNavigate={onNavigate}
      aria-current={pathname === href ? "page" : undefined}>
      {label}
    </Link>
  ));
}
