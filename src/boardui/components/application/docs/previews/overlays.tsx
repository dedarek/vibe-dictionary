"use client";

import { useTemplateCopy } from "@/components/foundations/template-copy/template-copy";
import { AccountMenuContent } from "@/components/application/dashboard/dashboard-user-menu";
import { Notification } from "@/components/base/notification/notification";
import { TreeViewPreview } from "@/components/application/docs/tree-view-preview";
import { ModalPreviewCard } from "@/components/application/docs/modal-preview";
import { DrawerPreviewCard } from "@/components/application/docs/drawer-preview";
import { PopoverPreviewCard } from "@/components/application/docs/popover-preview";
import { ToastPreviewCard } from "@/components/application/docs/toast-preview";
import { CommandPalettePreviewCard } from "@/components/application/docs/command-palette-preview";
import { ContextMenuPreviewCard } from "@/components/application/docs/context-menu-preview";
import { TOOLTIP_CARETS } from "@/components/base/tooltip/tooltip";
import { cx } from "@/utils/cx";
import { Center, Scaled } from "./frames";

/**
 * The four tails, all visible at once, instead of a button you have to hover.
 *
 * Drawn inline rather than through `TooltipTrigger`: a real tooltip renders in
 * a portal on `document.body`, so four permanently-open ones would float above
 * the whole page — over neighbouring cards and the sticky nav — instead of
 * sitting in this card. The caret geometry comes from the component's own
 * `TOOLTIP_CARETS`, so the tails cannot drift from the real thing.
 *
 * `placement` names where the tooltip sits relative to its trigger, so the
 * tail points the opposite way: `top` hangs its caret off the bottom edge.
 */
const TOOLTIP_TAIL_POSITION = {
  top: "top-full left-1/2 -translate-x-1/2",
  bottom: "bottom-full left-1/2 -translate-x-1/2",
  left: "start-full top-1/2 -translate-y-1/2",
  right: "end-full top-1/2 -translate-y-1/2",
} as const;

function TooltipBubble({
  placement,
  children,
}: {
  placement: keyof typeof TOOLTIP_TAIL_POSITION;
  children: React.ReactNode;
}) {
  const localize = useTemplateCopy();
  const caret = TOOLTIP_CARETS[placement];
  return localize((
    <div className="relative w-fit rounded-lg border border-border-button-default bg-background-primary-default px-2.5 py-1.5 text-caption-1-medium text-text-primary shadow-dropdown">
      {children}
      <svg
        aria-hidden
        width={caret.width}
        height={caret.height}
        viewBox={`0 0 ${caret.width} ${caret.height}`}
        className={cx(
          "absolute block overflow-visible fill-background-primary-default stroke-border-button-default",
          TOOLTIP_TAIL_POSITION[placement],
        )}
        style={{ filter: `drop-shadow(${caret.shadow} rgb(0 0 0 / 0.05))` }}
      >
        <path d={caret.path} />
      </svg>
    </div>
  ));
}

function TooltipPreviewCard() {
  const localize = useTemplateCopy();
  return localize((
    <Center>
      <div className="grid grid-cols-2 place-items-center gap-x-5 gap-y-6">
        <TooltipBubble placement="top">Top</TooltipBubble>
        <TooltipBubble placement="bottom">Bottom</TooltipBubble>
        <TooltipBubble placement="left">Left</TooltipBubble>
        <TooltipBubble placement="right">Right</TooltipBubble>
      </div>
    </Center>
  ));
}

export function DropdownPreview() {
  const localize = useTemplateCopy();
  return localize((
    <div className="absolute top-5 left-1/2 flex w-[266px] -translate-x-1/2 flex-col rounded-[14px] border border-border-button-default bg-background-primary-default p-1 shadow-dropdown transition-transform duration-[700ms] ease-[cubic-bezier(.22,1,.36,1)] [transition-delay:250ms] sm:group-hover/card:-translate-y-[10px] sm:group-hover/card:[transition-delay:0ms]">
      <AccountMenuContent onSelect={() => {}} />
    </div>
  ));
}

export default {
  "/components/command-palette": CommandPalettePreviewCard,
  "/components/context-menu": ContextMenuPreviewCard,
  "/components/drawer": DrawerPreviewCard,
  "/components/dropdown": DropdownPreview,
  "/components/modal": () => (
    <Center>
      {/* The real 400px panel, scaled to the card: the surface keeps its
          true proportions instead of a squeezed copy. */}
      <div className="shrink-0 scale-[0.7]">
        <ModalPreviewCard />
      </div>
    </Center>
  ),
  "/components/notification": () => (
    <Center>
      <div className="w-full max-w-[268px]">
        <Notification
          status="success"
          title="Deployment finished"
          description="boardui.com is live on production."
          timestamp="2m ago"
        />
      </div>
    </Center>
  ),
  "/components/popover": PopoverPreviewCard,
  "/components/toast": ToastPreviewCard,
  "/components/tooltip": TooltipPreviewCard,
  "/components/tree-view": () => <Scaled width={384} insetRight><TreeViewPreview compact /></Scaled>,
};
