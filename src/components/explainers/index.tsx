import type { ComponentType } from "react";
import type { ExplainerKind } from "./kinds";
import { ExplainerPlayer } from "./player";
import { FormToInbox, LoginRls, PaymentWebhook } from "./scenes-apps";
import { AgentLoop, AutomationFlow, CrawlIndexRank } from "./scenes-grow";
import { AutoDeploy, PageLayers, Responsive, WebRequest } from "./scenes-web";

export { EXPLAINER_STEPS, type ExplainerKind } from "./kinds";

/** The drawing for each explainer (server-rendered SVG; see kit.tsx for how it animates). */
export const DRAWINGS: Record<ExplainerKind, ComponentType> = {
  "page-layers": PageLayers,
  "web-request": WebRequest,
  "auto-deploy": AutoDeploy,
  responsive: Responsive,
  "form-to-inbox": FormToInbox,
  "payment-webhook": PaymentWebhook,
  "login-rls": LoginRls,
  "crawl-index-rank": CrawlIndexRank,
  "automation-flow": AutomationFlow,
  "agent-loop": AgentLoop,
};

/** An animated explainer in a lesson: the drawing, played through the lesson's captions. */
export function Explainer({ kind, title, steps }: { kind: ExplainerKind; title: string; steps: string[] }) {
  const Draw = DRAWINGS[kind];
  return (
    <ExplainerPlayer title={title} steps={steps}>
      <Draw />
    </ExplainerPlayer>
  );
}
