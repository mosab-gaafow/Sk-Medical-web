"use client";

import { useRef, type ComponentPropsWithoutRef } from "react";
import { useInView } from "motion/react";

export function RevealSection({ className = "", ...props }: ComponentPropsWithoutRef<"section">) {
  const section = useRef<HTMLElement>(null);
  const entered = useInView(section, { once: true });
  return <section {...props} ref={section} className={className} data-entered={entered} />;
}
