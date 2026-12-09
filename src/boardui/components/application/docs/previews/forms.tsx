"use client";

import { useTemplateCopy } from "@/components/foundations/template-copy/template-copy";
import { useEffect, useState } from "react";
import { RiCheckboxCircleFill, RiMailLine, RiSearchLine } from "@remixicon/react";
import { Checkbox } from "@/components/base/checkbox/checkbox";
import { Tab, TabList, Tabs } from "@/components/base/tabs/tabs";
import { Input } from "@/components/base/input/input";
import { InputOtp } from "@/components/base/input-otp/input-otp";
import { Radio, RadioGroup } from "@/components/base/radio/radio";
import { SegmentedControl, SegmentedControlItem } from "@/components/base/segmented-control/segmented-control";
import { Slider } from "@/components/base/slider/slider";
import { Switch } from "@/components/base/switch/switch";
import { Textarea } from "@/components/base/textarea/textarea";
import { SearchFieldPreviewCard } from "@/components/application/docs/search-field-preview";
import { Center, useCardHover } from "./frames";

function CheckboxPreview() {
  const localize = useTemplateCopy();
  return localize((
    <Center>
      <div className="flex flex-col gap-3">
        <Checkbox defaultSelected>Selected</Checkbox>
        <Checkbox>Unselected</Checkbox>
        <Checkbox isIndeterminate>Indeterminate</Checkbox>
      </div>
    </Center>
  ));
}

/** On hover, selection walks the options top to bottom and wraps. */
function RadioPreview() {
  const localize = useTemplateCopy();
  const { ref, hovered } = useCardHover();
  const [value, setValue] = useState("weekly");

  useEffect(() => {
    if (!hovered) return;
    const order = ["weekly", "monthly", "yearly"];
    let i = 0;
    const id = window.setInterval(() => {
      i = (i + 1) % order.length;
      setValue(order[i]);
    }, 900);
    return () => {
      window.clearInterval(id);
      setValue("weekly");
    };
  }, [hovered]);

  return localize((
    <Center>
      <RadioGroup
        ref={ref}
        value={value}
        onChange={setValue}
        aria-label="Frequency"
        className="flex flex-col gap-3"
      >
        <Radio value="weekly">Weekly</Radio>
        <Radio value="monthly">Monthly</Radio>
        <Radio value="yearly">Yearly</Radio>
      </RadioGroup>
    </Center>
  ));
}

/** On hover, the switches take turns flipping: first one, then the other. */
function SwitchPreview() {
  const localize = useTemplateCopy();
  const { ref, hovered } = useCardHover();
  const [on, setOn] = useState([true, false]);

  useEffect(() => {
    if (!hovered) return;
    let turn = 0;
    const id = window.setInterval(() => {
      const idx = turn % 2;
      setOn((prev) => prev.map((v, i) => (i === idx ? !v : v)));
      turn += 1;
    }, 700);
    return () => {
      window.clearInterval(id);
      setOn([true, false]);
    };
  }, [hovered]);

  return localize((
    <Center>
      <div ref={ref} className="flex flex-col items-start gap-4">
        <Switch isSelected={on[0]} onChange={(v) => setOn((p) => [v, p[1]])} aria-label="First" />
        <Switch isSelected={on[1]} onChange={(v) => setOn((p) => [p[0], v])} aria-label="Second" />
      </div>
    </Center>
  ));
}

/** On hover: the thumb nudges end, sweeps start, and settles back home. */
function SliderPreview() {
  const localize = useTemplateCopy();
  const { ref, hovered } = useCardHover();
  const [value, setValue] = useState(62);

  useEffect(() => {
    if (!hovered) return;
    const frames = [
      { t: 0, v: 62 },
      { t: 600, v: 79 },
      { t: 1500, v: 31 },
      { t: 2250, v: 62 },
    ];
    const ease = (x: number) => (x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2);
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = now - start;
      const i = frames.findIndex((f) => f.t > t);
      if (i === -1) {
        setValue(62);
        return;
      }
      const a = frames[i - 1];
      const b = frames[i];
      setValue(Math.round(a.v + (b.v - a.v) * ease((t - a.t) / (b.t - a.t))));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [hovered]);

  return localize((
    <Center>
      <div ref={ref} className="w-full max-w-[220px]">
        <Slider value={value} onChange={(v) => setValue(v as number)} thumbLabel="Value" />
      </div>
    </Center>
  ));
}

/**
 * On hover the filled code deletes end-to-left, a new one types in
 * digit-by-digit, and a small success line confirms it — the whole lifecycle
 * of the component in one pass. Leaving the card resets it for the next pass.
 */
function InputOtpPreviewCard() {
  const localize = useTemplateCopy();
  const { ref, hovered } = useCardHover();
  const [value, setValue] = useState("204915");
  const [verified, setVerified] = useState(false);

  useEffect(() => {
    if (!hovered) return;
    const CODE = "731428";
    const timers: number[] = [];
    let delay = 400;
    for (let remaining = 5; remaining >= 0; remaining--) {
      const next = "204915".slice(0, remaining);
      timers.push(window.setTimeout(() => setValue(next), delay));
      delay += 160;
    }
    delay += 300;
    for (let typed = 1; typed <= CODE.length; typed++) {
      const next = CODE.slice(0, typed);
      timers.push(window.setTimeout(() => setValue(next), delay));
      delay += 240;
    }
    delay += 400;
    timers.push(window.setTimeout(() => setVerified(true), delay));
    // Cleanup doubles as the reset: leaving the card puts the original code
    // back so the next hover replays the whole pass.
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      setValue("204915");
      setVerified(false);
    };
  }, [hovered]);

  // The box the demo is "in": deletion clears down to this index, typing fills
  // it next. The component's real active state is `:focus-visible`, which a
  // scripted demo can't hold without stealing the page's focus, so the ring is
  // drawn as an overlay that slides between boxes instead — same classes as
  // the input's own focus ring, minus the focus.
  const activeIndex = Math.min(value.length, 5);

  return localize((
    <Center>
      <div ref={ref} className="relative scale-[0.82]">
        <InputOtp value={value} onChange={setValue} aria-label="Verification code" />
        <div
          aria-hidden
          className={`pointer-events-none absolute top-0 size-12 rounded-2lg border border-border-focus-ring ring-2 ring-border-focus-ring transition-[start,opacity] duration-200 ease ${hovered && !verified ? "opacity-100" : "opacity-0"}`}
          style={{ left: activeIndex * 56 }}
        />
      </div>
      <div
        aria-hidden
        className={`absolute inset-x-0 bottom-4 flex items-center justify-center gap-1 text-caption-1-medium text-notification-success-foreground transition-opacity duration-300 ${verified ? "opacity-100" : "opacity-0"}`}
      >
        <RiCheckboxCircleFill className="size-4" />
        Code verified
      </div>
    </Center>
  ));
}

/**
 * On hover the two fields fill themselves in turn: an email address types
 * into the first, then a query into the second, each showing the active ring
 * while it is being written.
 *
 * The ring is painted through `fieldClassName` rather than by focusing the
 * input for real: a scripted `.focus()` would steal the caret from whatever
 * the visitor was doing and scroll the card into view. `fieldClassName` is
 * last in the field's own `cx` chain, so it wins over the resting ring.
 */
function InputPreviewCard() {
  const localize = useTemplateCopy();
  const { ref, hovered } = useCardHover();
  const [email, setEmail] = useState("");
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<"none" | "email" | "query">("none");

  useEffect(() => {
    if (!hovered) return;
    const EMAIL = "hello@boardui.com";
    const QUERY = "data table";
    const timers: number[] = [];
    let delay = 350;

    timers.push(window.setTimeout(() => setActive("email"), delay));
    delay += 220;
    for (let i = 1; i <= EMAIL.length; i++) {
      const next = EMAIL.slice(0, i);
      timers.push(window.setTimeout(() => setEmail(next), delay));
      delay += 55;
    }

    // Beat between the two fields, so the hand-off is legible.
    delay += 550;
    timers.push(window.setTimeout(() => setActive("query"), delay));
    delay += 220;
    for (let i = 1; i <= QUERY.length; i++) {
      const next = QUERY.slice(0, i);
      timers.push(window.setTimeout(() => setQuery(next), delay));
      delay += 75;
    }
    delay += 500;
    timers.push(window.setTimeout(() => setActive("none"), delay));

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      setEmail("");
      setQuery("");
      setActive("none");
    };
  }, [hovered]);

  const ring = (field: "email" | "query") =>
    active === field ? "ring-border-button-active" : undefined;

  return localize((
    <Center>
      <div ref={ref} className="flex w-full max-w-[230px] flex-col gap-3">
        <Input
          placeholder="you@company.com"
          leadingIcon={RiMailLine}
          value={email}
          onChange={setEmail}
          fieldClassName={ring("email")}
        />
        <Input
          placeholder="Search"
          leadingIcon={RiSearchLine}
          value={query}
          onChange={setQuery}
          fieldClassName={ring("query")}
        />
      </div>
    </Center>
  ));
}

/**
 * The auto-growing field, typed on hover: the shell gains a line as the note
 * wraps and the counter keeps pace, which is the whole point of the component.
 */
function TextareaPreviewCard() {
  const localize = useTemplateCopy();
  const { ref, hovered } = useCardHover();
  const [note, setNote] = useState("");

  useEffect(() => {
    if (!hovered) return;
    const NOTE = "Ship the release notes before Friday.";
    const timers: number[] = [];
    let delay = 350;
    for (let i = 1; i <= NOTE.length; i++) {
      const next = NOTE.slice(0, i);
      timers.push(window.setTimeout(() => setNote(next), delay));
      delay += 45;
    }
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      setNote("");
    };
  }, [hovered]);

  return localize((
    <Center>
      <div ref={ref} className="w-full max-w-[230px]">
        <Textarea
          aria-label="Note"
          placeholder="Leave a note"
          value={note}
          onChange={setNote}
          autoResize
          rows={2}
          maxRows={4}
          maxLength={120}
          showCount
          fieldClassName={hovered ? "ring-border-button-active" : undefined}
        />
      </div>
    </Center>
  ));
}

export default {
  "/components/checkbox": CheckboxPreview,
  "/components/input": InputPreviewCard,
  "/components/input-otp": InputOtpPreviewCard,
  "/components/radio": RadioPreview,
  "/components/search-field": SearchFieldPreviewCard,
  "/components/segmented-control": () => (
    <Center>
      <SegmentedControl defaultSelectedKeys={["weekly"]} aria-label="Period">
        <SegmentedControlItem id="weekly">Weekly</SegmentedControlItem>
        <SegmentedControlItem id="monthly">Monthly</SegmentedControlItem>
        <SegmentedControlItem id="yearly">Yearly</SegmentedControlItem>
      </SegmentedControl>
    </Center>
  ),
  "/components/slider": SliderPreview,
  "/components/switch": SwitchPreview,
  "/components/textarea": TextareaPreviewCard,
  "/components/tabs": () => (
    <Center>
      <Tabs defaultSelectedKey="components">
        <TabList aria-label="Sections">
          <Tab id="components" count={48}>
            Components
          </Tab>
          <Tab id="blocks" count={6}>
            Blocks
          </Tab>
          <Tab id="charts">Charts</Tab>
        </TabList>
      </Tabs>
    </Center>
  ),
};
