/**
 * Fixed case-study questionnaire.
 * You answer these in the CMS; answers are mapped into homepage / work display fields.
 */

export type CaseQuestionType = "text" | "textarea" | "number" | "boolean" | "select";

export type CaseQuestion = {
  id: string;
  section: string;
  label: string;
  help?: string;
  type: CaseQuestionType;
  required?: boolean;
  options?: readonly { value: string; label: string }[];
};

export const CASE_STUDY_QUESTIONS: readonly CaseQuestion[] = [
  {
    id: "clientName",
    section: "Client",
    label: "Public client or project name",
    help: "Exactly as it should appear on the website.",
    type: "text",
    required: true,
  },
  {
    id: "canNameClient",
    section: "Client",
    label: "May we name this client publicly?",
    type: "boolean",
    required: true,
  },
  {
    id: "industry",
    section: "Client",
    label: "Industry / sector",
    type: "text",
  },
  {
    id: "slug",
    section: "Publishing",
    label: "Case study URL slug (optional)",
    help: "e.g. trust-and-hope — leave blank for homepage slider only.",
    type: "text",
  },
  {
    id: "status",
    section: "Publishing",
    label: "Publish status",
    type: "select",
    required: true,
    options: [
      { value: "draft", label: "Draft (hidden from site)" },
      { value: "published", label: "Published" },
    ],
  },
  {
    id: "metricsVerified",
    section: "Publishing",
    label: "Are the metrics below verified and approved to publish?",
    type: "boolean",
    required: true,
  },
  {
    id: "problem",
    section: "Story",
    label: "What problem were they facing?",
    help: "Shown as the Problem line on the site.",
    type: "textarea",
    required: true,
  },
  {
    id: "built",
    section: "Story",
    label: "What did Admark build?",
    help: "Shown as the Built line on the site.",
    type: "textarea",
    required: true,
  },
  {
    id: "result",
    section: "Story",
    label: "What changed after launch?",
    help: "Shown as the Result line on the site.",
    type: "textarea",
    required: true,
  },
  {
    id: "stat1Value",
    section: "Metric 1",
    label: "Metric 1 — number",
    type: "number",
    required: true,
  },
  {
    id: "stat1Prefix",
    section: "Metric 1",
    label: "Metric 1 — prefix (e.g. ₹)",
    type: "text",
  },
  {
    id: "stat1Suffix",
    section: "Metric 1",
    label: "Metric 1 — suffix (e.g. %, L+, x)",
    type: "text",
  },
  {
    id: "stat1Label",
    section: "Metric 1",
    label: "Metric 1 — label under the number",
    type: "text",
    required: true,
  },
  {
    id: "stat2Value",
    section: "Metric 2",
    label: "Metric 2 — number",
    type: "number",
    required: true,
  },
  {
    id: "stat2Prefix",
    section: "Metric 2",
    label: "Metric 2 — prefix",
    type: "text",
  },
  {
    id: "stat2Suffix",
    section: "Metric 2",
    label: "Metric 2 — suffix",
    type: "text",
  },
  {
    id: "stat2Label",
    section: "Metric 2",
    label: "Metric 2 — label under the number",
    type: "text",
    required: true,
  },
] as const;

export function answersToCaseDisplay(answers: Record<string, string | number | boolean>) {
  const name = String(answers.clientName ?? "").trim() || "Untitled case";
  const stat = (valueKey: string, prefixKey: string, suffixKey: string, labelKey: string) => ({
    to: Number(answers[valueKey] ?? 0),
    prefix: String(answers[prefixKey] ?? "") || undefined,
    suffix: String(answers[suffixKey] ?? "") || undefined,
    label: String(answers[labelKey] ?? "").trim() || "metric",
  });

  return {
    name,
    stats: [
      stat("stat1Value", "stat1Prefix", "stat1Suffix", "stat1Label"),
      stat("stat2Value", "stat2Prefix", "stat2Suffix", "stat2Label"),
    ] as [ReturnType<typeof stat>, ReturnType<typeof stat>],
    problem: String(answers.problem ?? "").trim(),
    built: String(answers.built ?? "").trim(),
    result: String(answers.result ?? "").trim(),
  };
}
