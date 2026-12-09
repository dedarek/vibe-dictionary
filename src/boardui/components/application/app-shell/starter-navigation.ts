"use client";

import { RiChatAiLine, RiDashboardLine, RiLayoutGridLine, RiLoginBoxLine, RiUserAddLine } from "@remixicon/react";
import { usePathname } from "next/navigation";
import type { DashboardNavItem } from "@/components/application/dashboard/dashboard-sidebar";

/** "" in a deployed starter, the site prefix on boardui.com. */
export function useStarterBase(): string {
  const pathname = usePathname() ?? "";
  // Preserve an optional language prefix on the hosted preview. Installed
  // starters still use their normal root routes.
  return pathname.match(/^((?:\/[a-z]{2}(?:-[a-zA-Z]{2})?)?\/templates\/chat-starter)(?:\/|$)/)?.[1] ?? "";
}

export function starterNav(base: string): DashboardNavItem[] {
  return [
    { key: "chat", label: "Chat", icon: RiChatAiLine, href: base || "/" },
    { key: "dashboard", label: "Dashboard", icon: RiDashboardLine, href: `${base}/dashboard` },
    { key: "components", label: "Components and Blocks", icon: RiLayoutGridLine, href: `${base}/components` },
    // Auth screens, as examples: full-page, so nothing is selected while on them.
    { key: "login", label: "Sign in", icon: RiLoginBoxLine, href: `${base}/login` },
    { key: "signup", label: "Sign up", icon: RiUserAddLine, href: `${base}/signup` },
  ];
}

/** The nav key of the page at the current URL. */
export function useStarterSelected(): string {
  const pathname = usePathname() ?? "";
  const base = useStarterBase();
  const rest = pathname.slice(base.length);
  if (rest.startsWith("/dashboard")) return "dashboard";
  if (rest.startsWith("/components")) return "components";
  return "chat";
}
