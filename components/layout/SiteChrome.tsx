"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { company } from "@/content/company";

/**
 * Shows the CanCraft header, footer and mobile bar everywhere except the INFINITY page, which is a
 * brand page with its own header and footer (components/infinity). All other pages render exactly
 * as before.
 */
export function SiteChrome({ children }: { children: ReactNode }) {
  return usePathname() === company.ownBrand.href ? null : <>{children}</>;
}
