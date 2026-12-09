"use client";

import { useTemplateCopy } from "@/components/foundations/template-copy/template-copy";
import { useEffect } from "react";
import { RiAddLine, RiArrowRightSLine, RiDeleteBinLine, RiFileTextLine, RiFolder3Line, RiHome5Line, RiSearchLine, RiSettings3Line, RiUserLine } from "@remixicon/react";
import { Announcement } from "@/components/base/announcement/announcement";
import { Avatar } from "@/components/base/avatar/avatar";
import { Chip } from "@/components/base/badges/chip";
import { Breadcrumb, BreadcrumbItem } from "@/components/base/breadcrumb/breadcrumb";
import { Button } from "@/components/base/buttons/button";
import { ButtonGroup, ButtonGroupItem } from "@/components/base/buttons/button-group";
import { CloseButton } from "@/components/base/buttons/close-button";
import { IconButton } from "@/components/base/buttons/icon-button";
import { LinkButton } from "@/components/base/buttons/link-button";
import { Carousel, CarouselItem } from "@/components/base/carousel/carousel";
import { Divider } from "@/components/base/divider/divider";
import { Pagination } from "@/components/base/pagination/pagination";
import { SocialButton } from "@/components/base/social-button/social-button";
import { AccordionPreviewCard } from "@/components/application/docs/accordion-preview";
import { SpinnerPreviewCard } from "@/components/application/docs/spinner-preview";
import { ProgressPreviewCard } from "@/components/application/docs/progress-preview";
import { MeterPreviewCard } from "@/components/application/docs/meter-preview";
import { SkeletonPreviewCard } from "@/components/application/docs/skeleton-preview";
import { cx } from "@/utils/cx";
import { Center, useCardHover } from "./frames";

/**
 * While the card is hovered the carousel walks its slides, wrapping back to
 * the first when it runs out, for as long as the pointer stays. The component
 * has no controlled-index API (deliberately — it's a scroll-snap track), so
 * the demo drives the same scroll the arrow buttons do.
 */
function CarouselPreviewCard() {
  const localize = useTemplateCopy();
  const { ref, hovered } = useCardHover();

  useEffect(() => {
    if (!hovered) return;
    const track = ref.current?.querySelector<HTMLElement>(".overflow-x-auto");
    if (!track) return;
    const step = () => {
      const kids = Array.from(track.children) as HTMLElement[];
      if (kids.length < 2) return;
      const stride = kids[1].offsetLeft - kids[0].offsetLeft;
      const next = (Math.round(track.scrollLeft / stride) + 1) % kids.length;
      track.scrollTo({
        left: kids[next].offsetLeft - kids[0].offsetLeft,
        behavior: "smooth",
      });
    };
    const first = window.setTimeout(step, 400);
    const rest = window.setInterval(step, 1500);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(rest);
    };
  }, [hovered, ref]);

  return localize((
    <Center>
      <div ref={ref} className="w-full max-w-[240px]">
        <Carousel aria-label="Preview" showArrows={false}>
          {[
            `${import.meta.env.BASE_URL}carousel/kitchen.webp`,
            `${import.meta.env.BASE_URL}carousel/space-squid.webp`,
            `${import.meta.env.BASE_URL}carousel/sunrise.webp`,
          ].map((src) => (
            <CarouselItem key={src}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt=""
                className="h-[110px] w-full rounded-2lg object-cover"
              />
            </CarouselItem>
          ))}
        </Carousel>
      </div>
    </Center>
  ));
}

export default {
  "/components/color": () => (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
      {/* A painter's strip per hue — each column runs down its own scale, and
          the alternating offsets keep it from reading as a spreadsheet. */}
      <div className="flex items-center gap-2">
        {[
          ["bg-blue-300", "bg-blue-400", "bg-blue-500", "bg-blue-600"],
          ["bg-violet-300", "bg-violet-400", "bg-violet-500", "bg-violet-600"],
          ["bg-rose-300", "bg-rose-400", "bg-rose-500", "bg-rose-600"],
          ["bg-amber-300", "bg-amber-400", "bg-amber-500", "bg-amber-600"],
          ["bg-lime-300", "bg-lime-400", "bg-lime-500", "bg-lime-600"],
          ["bg-cyan-300", "bg-cyan-400", "bg-cyan-500", "bg-cyan-600"],
        ].map((scale, i) => (
          <div
            key={scale[0]}
            className={`flex flex-col overflow-hidden rounded-full ${i % 2 ? "translate-y-2.5" : "-translate-y-2.5"}`}
          >
            {scale.map((tone) => (
              <span key={tone} className={`h-8 w-7 ${tone}`} />
            ))}
          </div>
        ))}
      </div>
    </div>
  ),
  "/components/typography": () => (
    <div className="absolute inset-0 flex flex-col justify-center gap-1 overflow-hidden ps-6">
      <span className="text-display-4-semibold text-text-primary">Display</span>
      <span className="text-title-2-medium text-text-primary">Title</span>
      <span className="text-headline-medium text-text-secondary">Headline</span>
      <span className="text-body-regular text-text-tertiary">Body regular</span>
      <span className="font-mono text-caption-1-medium text-text-tertiary">Mono caption</span>
    </div>
  ),
  "/components/accordion": AccordionPreviewCard,
  "/components/announcement": () => (
    <Center>
      <div className="w-full max-w-[260px]">
        <Announcement
          title="Two new components"
          description="Carousel and Input OTP are installable through the CLI today."
          actionLabel="See what's new"
          dismissible
        />
      </div>
    </Center>
  ),
  "/components/avatar": () => (
    <Center>
      <div className="flex items-center">
        {[
          { src: `${import.meta.env.BASE_URL}avatars/john-clarkson.webp`, alt: "John Clarkson", initials: undefined },
          { src: `${import.meta.env.BASE_URL}avatars/aspen-lubin.webp`, alt: "Aspen Lubin", initials: undefined },
          { src: `${import.meta.env.BASE_URL}avatars/kianna-vaccaro.webp`, alt: "Kianna Vaccaro", initials: undefined },
          { src: undefined, alt: "Mertcan Esmergul", initials: "M" },
        ].map((person, i) => (
          <div
            key={person.alt}
            className={cx(
              "rounded-full ring-2 ring-background-primary-default transition-[translate,scale] duration-[450ms] ease-[cubic-bezier(.22,1,.36,1)]",
              i > 0 && "-ml-3",
              // Fan out symmetrically around the centre — the outer pair
              // travels 27px, the inner pair 9px — so the group spreads in
              // place instead of drifting end off the middle of the card.
              i === 0 && "sm:group-hover/card:-translate-x-[27px]",
              i === 1 && "sm:group-hover/card:-translate-x-[9px]",
              i === 2 && "sm:group-hover/card:translate-x-[9px]",
              i === 3 && "sm:group-hover/card:translate-x-[27px]",
              "sm:group-hover/card:-translate-y-1 sm:group-hover/card:scale-105",
            )}
            style={{ transitionDelay: `${i * 60}ms` }}
          >
            <Avatar size="lg" color="blue" src={person.src} initials={person.initials} alt={person.alt} />
          </div>
        ))}
      </div>
    </Center>
  ),
  "/components/breadcrumb": () => (
    <Center>
      <div className="flex flex-col items-start gap-2">
        <Breadcrumb>
          <BreadcrumbItem href="/">Home</BreadcrumbItem>
          <BreadcrumbItem href="/components">Team</BreadcrumbItem>
          <BreadcrumbItem current>Billing</BreadcrumbItem>
        </Breadcrumb>
        <Breadcrumb>
          <BreadcrumbItem href="/">Library</BreadcrumbItem>
          <BreadcrumbItem href="/components">Charts</BreadcrumbItem>
          <BreadcrumbItem current>Revenue</BreadcrumbItem>
        </Breadcrumb>
        <Breadcrumb>
          <BreadcrumbItem href="/" icon={RiHome5Line}>
            Home
          </BreadcrumbItem>
          <BreadcrumbItem href="/components" icon={RiSettings3Line}>
            Settings
          </BreadcrumbItem>
          <BreadcrumbItem current icon={RiUserLine}>
            Profile
          </BreadcrumbItem>
        </Breadcrumb>
        <Breadcrumb>
          <BreadcrumbItem href="/" icon={RiFolder3Line}>
            Files
          </BreadcrumbItem>
          <BreadcrumbItem href="/components" icon={RiFolder3Line}>
            Design
          </BreadcrumbItem>
          <BreadcrumbItem current icon={RiFileTextLine}>
            Brief
          </BreadcrumbItem>
        </Breadcrumb>
      </div>
    </Center>
  ),
  "/components/button": () => (
    <Center>
      <div className="flex flex-col items-center gap-3">
        <div className="flex items-center gap-2">
          <Button leadingIcon={RiAddLine}>Primary</Button>
          <Button variant="secondary">Secondary</Button>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger" leadingIcon={RiDeleteBinLine}>
            Delete
          </Button>
        </div>
      </div>
    </Center>
  ),
  "/components/button-group": () => (
    <Center>
      <ButtonGroup aria-label="Range">
        <ButtonGroupItem>Day</ButtonGroupItem>
        <ButtonGroupItem selected>Week</ButtonGroupItem>
        <ButtonGroupItem>Month</ButtonGroupItem>
      </ButtonGroup>
    </Center>
  ),
  "/components/carousel": CarouselPreviewCard,
  "/components/chip": () => (
    <Center>
      <div className="flex max-w-[248px] flex-wrap items-center justify-center gap-1.5">
        {[
          { color: "lime", label: "Completed", variant: "bold" },
          { color: "yellow", label: "Waiting", variant: "subtle" },
          { color: "purple", label: "+14.8%", variant: "bold" },
          { color: "cyan", label: "Confirmed", variant: "caption" },
          { color: "rose", label: "Failed", variant: "bold" },
          { color: "blue", label: "In review", variant: "subtle" },
          { color: "gray", label: "v2.4.0", variant: "caption" },
          { color: "neutral", label: "Draft", variant: "bold" },
          { color: "lime", label: "Live", variant: "subtle" },
          { color: "rose", label: "-3.2%", variant: "caption" },
          { color: "purple", label: "Beta", variant: "bold" },
          { color: "soft", label: "Archived", variant: "subtle" },
        ].map((chip) => (
          <Chip
            key={chip.label}
            color={chip.color as "lime"}
            variant={chip.variant as "bold"}
          >
            {chip.label}
          </Chip>
        ))}
      </div>
    </Center>
  ),
  "/components/close-button": () => (
    <Center>
      <div className="flex items-center gap-3">
        <CloseButton size="xs" aria-label="Close" />
        <CloseButton size="sm" aria-label="Close" />
        <CloseButton size="md" aria-label="Close" />
      </div>
    </Center>
  ),
  "/components/divider": () => (
    <Center>
      <div className="flex w-full max-w-[220px] flex-col gap-5">
        <Divider />
        <Divider>or</Divider>
      </div>
    </Center>
  ),
  "/components/icon-button": () => (
    <Center>
      <div className="flex items-center gap-2">
        <IconButton icon={RiAddLine} aria-label="Add" />
        <IconButton icon={RiSearchLine} aria-label="Search" />
        <IconButton icon={RiDeleteBinLine} aria-label="Delete" />
      </div>
    </Center>
  ),
  "/components/link-button": () => (
    <Center>
      <div className="flex flex-col items-center gap-3">
        <LinkButton>View documentation</LinkButton>
        <LinkButton trailingIcon={RiArrowRightSLine}>Browse components</LinkButton>
      </div>
    </Center>
  ),
  "/components/meter": MeterPreviewCard,
  "/components/pagination": () => (
    <Center>
      {/* Full width: the nav spreads Previous / pages / Next across it, and at
          this width its own compact mode kicks in, so nothing clips. */}
      <div className="w-full">
        <Pagination page={3} totalPages={10} onChange={() => {}} />
      </div>
    </Center>
  ),
  "/components/progress": ProgressPreviewCard,
  "/components/skeleton": SkeletonPreviewCard,
  "/components/social-button": () => (
    <Center>
      <div className="flex w-full max-w-[230px] flex-col gap-2">
        <SocialButton brand="google" size="small" appearance="white" fullWidth />
        <SocialButton brand="apple" size="small" appearance="white" fullWidth />
        <SocialButton brand="github" size="small" appearance="white" fullWidth />
      </div>
    </Center>
  ),
  "/components/spinner": SpinnerPreviewCard,
};
