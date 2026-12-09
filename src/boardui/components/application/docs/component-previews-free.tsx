"use client";

import basics from "./previews/basics";
import forms from "./previews/forms";
import pickers from "./previews/pickers";
import overlays from "./previews/overlays";
import tables from "./previews/tables";
import workspace from "./previews/workspace";
import charts from "./previews/charts";
import chat from "./previews/chat";
import type { PreviewHref } from "@/components/application/docs/component-preview-hrefs";

export { FREE_PREVIEW_OPTIONS, TEMPLATE_CARD, type PreviewOptions } from "./previews/options";
export { Scaled, TemplateFrame } from "./previews/frames";

export const FREE_COMPONENT_PREVIEWS: Partial<Record<PreviewHref, () => React.ReactElement>> = {
  ...basics,
  ...forms,
  ...pickers,
  ...overlays,
  ...tables,
  ...workspace,
  ...charts,
  ...chat,
};
