"use client";

import { AgentChat } from "@/components/application/agent-chat/agent-chat";
import { TemplateFrame } from "./frames";

export default {
  "/components/chat-starter": () => (
    <TemplateFrame>
      <AgentChat contained />
    </TemplateFrame>
  ),
};
