"use client";

import { useTemplateCopy } from "@/components/foundations/template-copy/template-copy";
import { useCallback, useEffect, useRef, useState } from "react";
import { parseDate, type CalendarDate } from "@internationalized/date";
import Image from "next/image";
import { RangeCalendar } from "react-aria-components";
import { RiFlagLine, RiGlobalLine } from "@remixicon/react";
import { Button } from "@/components/base/buttons/button";
import { MonthPanel } from "@/components/base/date-picker/shared";
import { FileUpload } from "@/components/base/file-upload/file-upload";
import { Avatar } from "@/components/base/avatar/avatar";
import { cx } from "@/utils/cx";
import { Select, SelectItem } from "@/components/base/select/select";
import { ComboBoxPreviewCard } from "@/components/application/docs/combobox-preview";
import { TokenInputPreviewCard } from "@/components/application/docs/token-input-preview";
import { NumberFieldPreviewCard } from "@/components/application/docs/number-field-preview";
import { TimeFieldPreviewCard } from "@/components/application/docs/time-field-preview";
import { TagGroupPreviewCard } from "@/components/application/docs/tag-group-preview";
import { DateCalendarPreviewCard } from "@/components/application/docs/date-calendar-preview";
import { ColorPickerPreviewCard } from "@/components/application/docs/color-picker-preview";
import { Center } from "./frames";

/**
 * The Select trigger at rest. The card previously showed an `Input` here,
 * which is a different component entirely.
 */
function SelectPreviewCard() {
  const localize = useTemplateCopy();
  return localize((
    <Center>
      <div className="w-full max-w-[168px]">
        <Select aria-label="Framework" defaultSelectedKey="react">
          <SelectItem id="react">React</SelectItem>
          <SelectItem id="vue">Vue</SelectItem>
          <SelectItem id="svelte">Svelte</SelectItem>
        </Select>
      </div>
    </Center>
  ));
}

function DocumentPluginIcon({ className }: { className?: string }) {
  const localize = useTemplateCopy();
  return localize((
    <span className={cx("inline-flex shrink-0", className)}>
      <Image
        src={`${import.meta.env.BASE_URL}ai-chat/plugin-documents.svg`}
        alt=""
        width={48}
        height={48}
        unoptimized
        className="theme-asset-light size-full object-contain"
        aria-hidden
      />
      <Image
        src={`${import.meta.env.BASE_URL}ai-chat/plugin-documents-dark.svg`}
        alt=""
        width={48}
        height={48}
        unoptimized
        className="theme-asset-dark size-full object-contain"
        aria-hidden
      />
    </span>
  ));
}

export function FileUploadPreview() {
  const localize = useTemplateCopy();
  const containerRef = useRef<HTMLDivElement>(null);
  const dropTimerRef = useRef<number | null>(null);
  const busyUntilRef = useRef(0);
  const [showDropFile, setShowDropFile] = useState(false);

  const startDropDemo = useCallback(() => {
    if (dropTimerRef.current !== null || Date.now() < busyUntilRef.current) return;
    if (window.matchMedia("(max-width: 639px)").matches) return;

    setShowDropFile(true);
    dropTimerRef.current = window.setTimeout(() => {
      const input = containerRef.current?.querySelector<HTMLInputElement>('input[type="file"]');
      if (input) {
        const transfer = new DataTransfer();
        transfer.items.add(
          new File([new Uint8Array(1_800_000)], "boardui-components.pdf", { type: "application/pdf" }),
        );
        input.files = transfer.files;
        input.dispatchEvent(new Event("change", { bubbles: true }));
        busyUntilRef.current = Date.now() + 5000;
      }
      dropTimerRef.current = window.setTimeout(() => {
        dropTimerRef.current = null;
        setShowDropFile(false);
      }, 300);
    }, 1250);
  }, []);

  const cancelPendingDrop = useCallback(() => {
    if (dropTimerRef.current !== null) {
      window.clearTimeout(dropTimerRef.current);
      dropTimerRef.current = null;
    }
    setShowDropFile(false);
  }, []);

  useEffect(() => {
    const card = containerRef.current?.closest("article");
    card?.addEventListener("mouseenter", startDropDemo);
    card?.addEventListener("mouseleave", cancelPendingDrop);

    return () => {
      card?.removeEventListener("mouseenter", startDropDemo);
      card?.removeEventListener("mouseleave", cancelPendingDrop);
      if (dropTimerRef.current !== null) window.clearTimeout(dropTimerRef.current);
    };
  }, [cancelPendingDrop, startDropDemo]);

  return localize((
    <div
      ref={containerRef}
      className="absolute top-8 left-1/2 w-[265px] -translate-x-1/2 sm:top-6"
    >
      <FileUpload
        renderFileIcon={() => <DocumentPluginIcon className="size-6" />}
      />
      {showDropFile ? (
        <span
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-1/2 z-30 -translate-x-1/2 -translate-y-1/2"
        >
          <DocumentPluginIcon className="animate-landing-file-drop size-12" />
        </span>
      ) : null}
    </div>
  ));
}

export function MeetingSchedulePreview() {
  const localize = useTemplateCopy();
  const [date, setDate] = useState<CalendarDate>(parseDate("2026-08-10"));

  return localize((
    <div className="absolute top-[19px] start-4 flex h-[430px] w-[700px] origin-top-left rtl:origin-top-right scale-[calc((100cqw-32px)/1000)] gap-4 rounded-3xl bg-background-secondary-default p-3 sm:scale-[calc((100cqw-32px)/700)] xl:start-5 xl:scale-[0.47]">
      <div className="flex w-[220px] shrink-0 flex-col gap-4 rounded-2xl bg-background-primary-default p-4 shadow-xs">
        <Avatar size="sm" color="blue" initials="M" />
        <div>
          <p className="text-body-medium text-text-primary">Mertcan Esmergul</p>
          <p className="text-body-2-regular text-text-secondary">hi@mertcan.works</p>
        </div>
        <div className="flex flex-col gap-1">
          <p className="text-headline-medium text-text-primary">30 min intro meeting</p>
          <p className="text-body-2-regular text-text-secondary">
            Let&apos;s discuss your design needs and how we can collaborate 🥳
          </p>
        </div>
        <div className="mt-auto flex flex-col gap-2 text-body-2-medium text-text-secondary">
          <span className="flex items-center gap-1.5"><RiGlobalLine className="size-4" />30 minutes</span>
          <span className="flex items-center gap-1.5"><RiFlagLine className="size-4" />English</span>
        </div>
      </div>
      <RangeCalendar aria-label="Meeting date" value={{ start: date, end: date }} onChange={(range) => setDate(range.start)}>
        <MonthPanel offset={0} showNext />
      </RangeCalendar>
      <div className="flex w-[170px] flex-col gap-2 rounded-2xl bg-background-primary-default p-3">
        {["14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00"].map((time) => (
          <Button key={time} variant="secondary" size="small">{time}</Button>
        ))}
      </div>
    </div>
  ));
}

export default {
  "/components/color-picker": ColorPickerPreviewCard,
  "/components/combobox": ComboBoxPreviewCard,
  "/components/date-calendar": DateCalendarPreviewCard,
  "/components/date-picker": MeetingSchedulePreview,
  "/components/file-upload": FileUploadPreview,
  "/components/number-field": NumberFieldPreviewCard,
  "/components/select": SelectPreviewCard,
  "/components/tag-group": TagGroupPreviewCard,
  "/components/time-field": TimeFieldPreviewCard,
  "/components/token-input": TokenInputPreviewCard,
};
