"use client";

import { useTemplateCopy } from "@/components/foundations/template-copy/template-copy";
import { AgentThinking } from "@/components/application/agent-thinking/agent-thinking";
import { DashboardSidebar } from "@/components/application/dashboard/dashboard-sidebar";
import { AuthCard } from "@/components/application/auth/auth-card";
import { NotificationCenterDemo } from "@/components/application/notification-center/notification-center-demo";
import { SettingsGeneral } from "@/components/application/settings/settings-general";
import { InlineScaled } from "./frames";

export function SidebarPreview() {
  const localize = useTemplateCopy();
  return localize((
    <div className="absolute top-[19px] left-1/2 h-[732px] w-[260px] -translate-x-1/2 transition-transform duration-[1400ms] ease-[cubic-bezier(.22,1,.36,1)] [transition-delay:250ms] sm:group-hover/card:-translate-y-[554px] sm:group-hover/card:[transition-delay:0ms]">
      <DashboardSidebar fluid showThemeToggle={false} />
    </div>
  ));
}

/**
 * The four thinking indicators, stacked.
 *
 * All four rather than one: the variants are the component, and a single dot
 * grid at rest would not say that. Timers off — four independent clocks
 * ticking in one card is noise, and the detail page is where they matter.
 */
export function AgentThinkingPreview() {
  const localize = useTemplateCopy();
  return localize((
    <div className="absolute inset-0 flex items-center justify-center p-5">
      {/* Left-aligned inside a centred column, so the indicators line up with
          each other rather than each row centring on its own label length. */}
      <div className="flex flex-col items-start gap-3.5">
        <AgentThinking variant="wave" label="Thinking" showTimer={false} />
        <AgentThinking variant="spin" label="Searching the docs" showTimer={false} />
        <AgentThinking variant="stars" label="Reading files" showTimer={false} />
        <AgentThinking variant="infinity" label="Writing the answer" showTimer={false} />
      </div>
    </div>
  ));
}

export default {
  "/components/auth-card": () => (
    <InlineScaled width={400} factor={0.95}>
      <AuthCard
        layout="inline"
        providers={["google", "apple", "github", "x"]}
        headingLevel={3}
      />
    </InlineScaled>
  ),
  "/components/sidebar": SidebarPreview,
  "/components/settings-modal": () => (
    <InlineScaled width={560} factor={0.9}>
      <SettingsGeneral planArtSrc={`${import.meta.env.BASE_URL}templates/settings-plan-art.webp`} />
    </InlineScaled>
  ),
  "/components/notification-center": () => (
    <InlineScaled width={400} factor={0.92}>
      <NotificationCenterDemo />
    </InlineScaled>
  ),
  "/components/agent-thinking": AgentThinkingPreview,
};
