"use client";

import { useTemplateCopy } from "@/components/foundations/template-copy/template-copy";
import { useEffect, useRef, useState } from "react";

/** Centres a small component in the card's preview area. */
export function Center({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const localize = useTemplateCopy();
  return localize((
    <div data-preview-layout="content" className={`flex min-h-full items-center justify-center p-5 ${className ?? ""}`}>
      {children}
    </div>
  ));
}

/**
 * Numeric scale, measured with JavaScript.
 *
 * The CSS route — `scale(calc(tan(atan2(<length>, <length>))))` — resolves in
 * Blink but not in iOS WebKit, where the whole transform drops and the charts
 * and templates painted unscaled or not at all on a real iPhone (a narrowed
 * desktop window never showed it, because that is still Blink). The inline
 * expressions stay as the first paint's best effort; once mounted, this
 * observer supplies a plain number every engine accepts, and re-supplies it on
 * resize and on the `sm` breakpoint flip.
 */
function useMeasuredScale(compute: (available: number, sm: boolean) => number) {
  const ref = useRef<HTMLDivElement>(null);
  const computeRef = useRef(compute);
  const [scale, setScale] = useState<number | null>(null);

  // Kept fresh in an effect rather than during render, which the lint rule
  // rightly flags; the observer only ever fires after mount anyway.
  useEffect(() => {
    computeRef.current = compute;
  });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const media = window.matchMedia("(min-width: 640px)");
    const measure = () => {
      const available = el.clientWidth;
      if (available > 0) setScale(computeRef.current(available, media.matches));
    };
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    media.addEventListener("change", measure);
    measure();
    return () => {
      observer.disconnect();
      media.removeEventListener("change", measure);
    };
  }, []);

  return { ref, scale };
}

/**
 * Per-width fit expressions for `Scaled`, written out as literal class strings
 * so Tailwind can see and generate them — an interpolated arbitrary value
 * never makes it into the stylesheet.
 *
 * Mobile fills 92% of the card, `sm:` and up the full width, both capped at
 * the chart's natural size so the square charts don't blow up past 1:1 on the
 * wide tablet cards.
 */
const SCALED_FIT: Record<number, string> = {
  330: "[--sc-fit:min(calc((100cqw_-_16px)*0.92),330px)] sm:[--sc-fit:min(calc((100cqw_-_16px)*1),330px)]",
  404: "[--sc-fit:min(calc((100cqw_-_16px)*0.92),404px)] sm:[--sc-fit:min(calc((100cqw_-_16px)*1),404px)]",
  560: "[--sc-fit:min(calc((100cqw_-_16px)*0.92),560px)] sm:[--sc-fit:min(calc((100cqw_-_16px)*1),560px)]",
  648: "[--sc-fit:min(calc((100cqw_-_16px)*0.92),648px)] sm:[--sc-fit:min(calc((100cqw_-_16px)*1),648px)]",
};

/**
 * The `insetRight` counterpart: from `sm:` up the chart clears 16px on both
 * sides, so the fit has to give back 32px rather than 16px or it would paint
 * straight through the new end padding.
 */
const SCALED_FIT_INSET: Record<number, string> = {
  330: "[--sc-fit:min(calc((100cqw_-_16px)*0.92),330px)] sm:[--sc-fit:min(calc(100cqw_-_32px),330px)]",
};

/**
 * Scales a full-size card into the preview area.
 *
 * Padded on the start only by default, so the card runs to the end edge of
 * the container rather than sitting in a box, which is how the landing's own
 * previews read. `insetRight` opts a chart into matching padding on the end
 * — the self-contained square charts read as cropped without it, where the
 * wide ones are meant to bleed. The fit expression trims the card back from
 * filling the full width, leaving it a little air; the bottom is covered by
 * the card's fade rather than a hard cut. New widths must be added to
 * `SCALED_FIT`.
 */
export function Scaled({
  width,
  insetRight = false,
  children,
}: {
  width: number;
  insetRight?: boolean;
  children: React.ReactNode;
}) {
  const localize = useTemplateCopy();
  // The wrapper's own clientWidth already accounts for the insets — its
  // `start-4` / `sm:end-4` classes are what the CSS expressions subtracted.
  // Mobile leaves a end inset equal to the wrapper's 16px start one, so the
  // two gaps match instead of the ~8% remainder all falling on the end.
  // `sm:` and up keeps the full-width bleed the desktop cards were tuned to.
  const { ref, scale } = useMeasuredScale((available, sm) =>
    Math.min(sm ? available : Math.max(available - 16, 1), width) / width,
  );

  return localize((
    <div
      ref={ref}
      className={`absolute inset-y-0 top-4 start-4 overflow-hidden ${
        insetRight ? "end-0 sm:end-4" : "end-0"
      }`}
    >
      {/* The calc casts the length ratio to the number `scale()` demands;
          the measured value replaces it after mount (see useMeasuredScale). */}
      <div
        className={`origin-top-left rtl:origin-top-right ${(insetRight ? SCALED_FIT_INSET[width] : SCALED_FIT[width]) ?? ""}`}
        style={{
          width,
          transform:
            scale === null
              ? `scale(calc(tan(atan2(var(--sc-fit), ${width}px))))`
              : `scale(${scale})`,
        }}
      >
        {children}
      </div>
    </div>
  ));
}

/**
 * A whole template screen, centred and scaled into the preview area.
 *
 * The 1280×855 canvas is the template detail page's own preview viewport, so a
 * template shows the same slice of itself here as it does there — the full
 * screen, not a crop. The card grows to hold the painted height (see
 * `TEMPLATE_CARD` below); border and radius are drawn oversized so they land
 * at roughly 1px / 12px after the ~0.33 scale.
 */
export function TemplateFrame({ children }: { children: React.ReactNode }) {
  const localize = useTemplateCopy();
  // Mirrors the CSS: a 390 canvas capped at 300px painted below `sm`, the
  // 1280 canvas filling the card minus 12px each side above it.
  const { ref, scale } = useMeasuredScale((available, sm) =>
    sm ? (available - 24) / 1280 : Math.min(available - 24, 300) / 390,
  );

  return localize((
    <div
      ref={ref}
      className="absolute inset-0 flex items-center justify-center overflow-hidden"
    >
      {/* The scale is the tan(atan2()) length-to-number cast — see `Scaled`.
          `--tpl-fit` keeps 12px of clear card on every side of the frame.

          Below `sm` the canvas is a 390×844 phone instead of the 1280×855
          desktop: the shells read the real viewport's media queries, so on a
          phone they lay out as phones, and painting that into a desktop-wide
          canvas is what produced the half-empty hybrid. The phone frame is
          also capped at 300px painted so it reads as a device, not a
          full-bleed stretch. */}
      <div
        // The subtractions live in explicit `calc()` with spaced operators:
        // bare `100cqw-24px` tokenizes as one junk unit and killed the whole
        // transform at desktop. `--template-preview-height` is the variable
        // the shells size themselves by (the template detail page sets it
        // too) — without it the chat shells fall back to content height and
        // leave the bottom of the canvas empty.
        className={
          "shrink-0 overflow-hidden rounded-[34px] border-[3px] border-border-button-default " +
          "h-[844px] w-[390px] [--tpl-w:390px] [--tpl-fit:min(calc(100cqw_-_24px),300px)] [--template-preview-height:844px] " +
          "sm:h-[855px] sm:w-[1280px] sm:[--tpl-w:1280px] sm:[--tpl-fit:calc(100cqw_-_24px)] sm:[--template-preview-height:855px]"
        }
        style={{
          transform:
            scale === null
              ? "scale(calc(tan(atan2(var(--tpl-fit), var(--tpl-w)))))"
              : `scale(${scale})`,
        }}
      >
        {children}
      </div>
    </div>
  ));
}

/**
 * The hand-rolled cousin of `Scaled` for previews with their own factor —
 * same measured-scale override, same top-left anchoring. `fullBleed` drops
 * the start inset so the content starts at the card's very edge (the table).
 */
export function InlineScaled({
  width,
  factor,
  fullBleed = false,
  children,
}: {
  width: number;
  factor: number;
  fullBleed?: boolean;
  children: React.ReactNode;
}) {
  const localize = useTemplateCopy();
  // Same equal-inset rule for the hand-scaled previews. The preview's own
  // trim (`factor`) is a desktop tuning: on a phone it was the leftover on
  // the end, so below `sm` the content fills to the matching inset.
  const { ref, scale } = useMeasuredScale(
    (available, sm) =>
      (Math.max(fullBleed ? available : available - 16, 1) * (sm ? factor : 1)) / width,
  );

  return localize((
    <div
      ref={ref}
      className={
        fullBleed
          ? "absolute inset-0 overflow-hidden"
          : "absolute inset-y-0 top-4 end-0 start-4 overflow-hidden"
      }
    >
      <div
        className="origin-top-left rtl:origin-top-right"
        style={{
          width,
          transform:
            scale === null
              ? `scale(calc(tan(atan2((100cqw${fullBleed ? "" : " - 16px"}) * ${factor}, ${width}px))))`
              : `scale(${scale})`,
        }}
      >
        {children}
      </div>
    </div>
  ));
}

/**
 * Hover state of the card an element sits in.
 *
 * The card's full-bleed link overlay swallows pointer events, so an inner
 * component never sees its own `mouseenter`. The article underneath still
 * fires, and the landing's CSS animations key off exactly that
 * (`group-hover/card:`); this is the same signal for previews whose demo
 * needs JavaScript rather than a transition.
 */
export function useCardHover() {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const card = ref.current?.closest("article");
    if (!card) return;
    const enter = () => setHovered(true);
    const leave = () => setHovered(false);
    card.addEventListener("mouseenter", enter);
    card.addEventListener("mouseleave", leave);
    return () => {
      card.removeEventListener("mouseenter", enter);
      card.removeEventListener("mouseleave", leave);
    };
  }, []);

  return { ref, hovered };
}
