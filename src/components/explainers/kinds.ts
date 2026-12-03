/**
 * The animated explainers and how many steps each drawing plays. Lessons give one caption per
 * step (src/content/lessons.test.ts checks the counts match). Kept apart from the drawings so
 * content types and tests can import it without pulling in any components.
 */
export const EXPLAINER_STEPS = {
  "page-layers": 5,
  "web-request": 5,
  "auto-deploy": 5,
  responsive: 5,
  "form-to-inbox": 5,
  "payment-webhook": 6,
  "login-rls": 5,
  "crawl-index-rank": 5,
  "automation-flow": 5,
  "agent-loop": 5,
} as const;

export type ExplainerKind = keyof typeof EXPLAINER_STEPS;
