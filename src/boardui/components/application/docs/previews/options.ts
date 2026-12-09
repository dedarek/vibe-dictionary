/**
 * Card sizing for the template cards: the preview area takes exactly the
 * height the scaled screen paints — fit width × canvas aspect — plus the 12px
 * of padding above and below it, and the card stops being fixed-height so the
 * text block sits under whatever that works out to. The mobile height follows
 * the phone canvas, `sm:` the desktop one; it repeats under `xl:` because the
 * base card sets its own `xl:` heights, which a bare override would leave
 * standing.
 */
export const TEMPLATE_CARD = {
  className: "h-auto xl:h-auto",
  previewClassName:
    "h-[calc(min(100cqw-24px,300px)*844/390+24px)] sm:h-[calc((100cqw-24px)*855/1280+24px)] xl:h-[calc((100cqw-24px)*855/1280+24px)]",
};

export type PreviewOptions = {
  fade?: boolean;
  fadeClassName?: string;
  fadeOnHover?: "sidebar" | "dropdown";
  releaseOverflowAfter?: number;
  className?: string;
  previewClassName?: string;
};

export const FREE_PREVIEW_OPTIONS: Record<string, PreviewOptions> = {
  "/components/data-grid": { fade: true },
  "/components/data-table": { fade: true },
  "/components/sidebar": { fade: true, fadeOnHover: "sidebar", releaseOverflowAfter: 1150 },
  "/components/dropdown": { fade: true, fadeOnHover: "dropdown", releaseOverflowAfter: 525 },
  "/components/date-picker": { fade: true },
  // Scaled chart cards, all taller than the preview area,
  "/components/stat-cards": { fade: true },
  "/components/orders-chart-card": {
    fade: true,
    className: "max-sm:h-[294px]",
    previewClassName: "max-sm:h-[192px]",
  },
  "/components/revenue-chart-card": {
    fade: true,
    className: "max-sm:h-[294px]",
    previewClassName: "max-sm:h-[192px]",
  },
  "/components/table": { fade: true },
  "/components/notification-center": { fade: true },
  "/components/settings-modal": { fade: true },
  "/components/auth-card": { fade: true },
  "/components/chat-starter": TEMPLATE_CARD,
};
