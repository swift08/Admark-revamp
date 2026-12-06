import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  EditorPanel,
  Field,
  SaveBar,
  TagLegend,
  inputClass,
  pageLeadClass,
  pageStackClass,
  pageTitleClass,
  textareaClass,
} from "@/components/cms/fields";
import { loadCmsSnapshot, saveCmsModules, type SaveMode } from "@/cms/store";
import type { CmsHomepage } from "@/cms/types";

export const Route = createFileRoute("/admin/homepage")({
  component: HomepageAdmin,
});

function HomepageAdmin() {
  const initial = useMemo(() => loadCmsSnapshot().homepage, []);
  const [home, setHome] = useState<CmsHomepage>(initial);
  const [dirty, setDirty] = useState(false);

  function patchHero(patch: Partial<CmsHomepage["hero"]>) {
    setHome((prev) => ({ ...prev, hero: { ...prev.hero, ...patch } }));
    setDirty(true);
  }

  function patchAbout(patch: Partial<CmsHomepage["about"]>) {
    setHome((prev) => ({ ...prev, about: { ...prev.about, ...patch } }));
    setDirty(true);
  }

  function patchHow(patch: Partial<CmsHomepage["howWeWork"]>) {
    setHome((prev) => ({ ...prev, howWeWork: { ...prev.howWeWork, ...patch } }));
    setDirty(true);
  }

  async function save(mode: SaveMode) {
    await saveCmsModules({ homepage: home }, mode);
    setDirty(false);
  }

  return (
    <div className={pageStackClass}>
      <header>
        <h1 className={`${pageTitleClass} mt-2`}>Homepage copy</h1>
        <p className={pageLeadClass}>
          Edit what visitors see first. Tagged fields drive Google and AI answers.
        </p>
      </header>

      <TagLegend />

      <EditorPanel title="Hero" hint="First screen — H1 for SEO, subcopy for AI answers.">
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Line 1" tag="seo">
            <input
              className={inputClass}
              value={home.hero.line1}
              onChange={(e) => patchHero({ line1: e.target.value })}
            />
          </Field>
          <Field label="Line 2" tag="seo">
            <input
              className={inputClass}
              value={home.hero.line2}
              onChange={(e) => patchHero({ line2: e.target.value })}
            />
          </Field>
          <Field label="Accent line (red)" tag="seo">
            <input
              className={inputClass}
              value={home.hero.accentLine}
              onChange={(e) => patchHero({ accentLine: e.target.value })}
            />
          </Field>
          <Field label="Trusted-by label">
            <input
              className={inputClass}
              value={home.hero.trustedByLabel}
              onChange={(e) => patchHero({ trustedByLabel: e.target.value })}
            />
          </Field>
          <div className="sm:col-span-2">
            <Field label="Subcopy" tag="aeo">
              <textarea
                className={textareaClass}
                value={home.hero.subcopy}
                onChange={(e) => patchHero({ subcopy: e.target.value })}
              />
            </Field>
          </div>
          <Field label="Primary CTA label">
            <input
              className={inputClass}
              value={home.hero.primaryCtaLabel}
              onChange={(e) => patchHero({ primaryCtaLabel: e.target.value })}
            />
          </Field>
          <Field label="Secondary CTA label">
            <input
              className={inputClass}
              value={home.hero.secondaryCtaLabel}
              onChange={(e) => patchHero({ secondaryCtaLabel: e.target.value })}
            />
          </Field>
        </div>
      </EditorPanel>

      <EditorPanel
        title="About section (homepage)"
        hint="Lead copy is the highest AEO priority on home."
        defaultOpen={false}
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Eyebrow">
            <input
              className={inputClass}
              value={home.about.eyebrow}
              onChange={(e) => patchAbout({ eyebrow: e.target.value })}
            />
          </Field>
          <Field label="Accent phrase" help="Must appear inside the heading.">
            <input
              className={inputClass}
              value={home.about.accent}
              onChange={(e) => patchAbout({ accent: e.target.value })}
            />
          </Field>
          <div className="sm:col-span-2">
            <Field label="Heading" tag="seo">
              <input
                className={inputClass}
                value={home.about.heading}
                onChange={(e) => patchAbout({ heading: e.target.value })}
              />
            </Field>
          </div>
          <div className="sm:col-span-2">
            <Field label="Lead (desktop)" tag="both">
              <textarea
                className={textareaClass}
                value={home.about.lead}
                onChange={(e) => patchAbout({ lead: e.target.value })}
              />
            </Field>
          </div>
          <div className="sm:col-span-2">
            <Field label="Lead (mobile)" tag="aeo">
              <textarea
                className={textareaClass}
                value={home.about.leadShort}
                onChange={(e) => patchAbout({ leadShort: e.target.value })}
              />
            </Field>
          </div>
          <Field label="Location line" tag="aeo">
            <input
              className={inputClass}
              value={home.about.locationLine}
              onChange={(e) => patchAbout({ locationLine: e.target.value })}
            />
          </Field>
          <Field label="Founded line" tag="aeo">
            <input
              className={inputClass}
              value={home.about.foundedLine}
              onChange={(e) => patchAbout({ foundedLine: e.target.value })}
            />
          </Field>
          <Field label="About CTA label">
            <input
              className={inputClass}
              value={home.about.aboutCtaLabel}
              onChange={(e) => patchAbout({ aboutCtaLabel: e.target.value })}
            />
          </Field>
          <Field label="Approach CTA label">
            <input
              className={inputClass}
              value={home.about.approachCtaLabel}
              onChange={(e) => patchAbout({ approachCtaLabel: e.target.value })}
            />
          </Field>
        </div>
        <div className="space-y-2 border-t border-tone-line pt-2.5">
          <p className="text-[11px] font-semibold text-[var(--cms-blue)]">Approach steps</p>
          {home.about.steps.map((step, index) => (
            <div key={index} className="grid gap-2 sm:grid-cols-2">
              <Field label={`Step ${index + 1} title`}>
                <input
                  className={inputClass}
                  value={step.title}
                  onChange={(e) => {
                    const steps = home.about.steps.map((item, i) =>
                      i === index ? { ...item, title: e.target.value } : item,
                    );
                    patchAbout({ steps });
                  }}
                />
              </Field>
              <Field label="Line">
                <input
                  className={inputClass}
                  value={step.line}
                  onChange={(e) => {
                    const steps = home.about.steps.map((item, i) =>
                      i === index ? { ...item, line: e.target.value } : item,
                    );
                    patchAbout({ steps });
                  }}
                />
              </Field>
            </div>
          ))}
        </div>
      </EditorPanel>

      <EditorPanel
        title="How we work"
        defaultOpen={false}
        hint="Process copy — useful for AEO ‘how do you work?’ answers."
      >
        <div className="grid gap-2 sm:grid-cols-2">
          <Field label="Eyebrow">
            <input
              className={inputClass}
              value={home.howWeWork.eyebrow}
              onChange={(e) => patchHow({ eyebrow: e.target.value })}
            />
          </Field>
          <Field label="Accent phrase">
            <input
              className={inputClass}
              value={home.howWeWork.accent}
              onChange={(e) => patchHow({ accent: e.target.value })}
            />
          </Field>
          <div className="sm:col-span-2">
            <Field label="Heading" tag="seo">
              <input
                className={inputClass}
                value={home.howWeWork.heading}
                onChange={(e) => patchHow({ heading: e.target.value })}
              />
            </Field>
          </div>
          <div className="sm:col-span-2">
            <Field label="Intro" tag="aeo">
              <textarea
                className={textareaClass}
                value={home.howWeWork.intro}
                onChange={(e) => patchHow({ intro: e.target.value })}
              />
            </Field>
          </div>
          <div className="sm:col-span-2">
            <Field
              label="Note under steps"
              tag="aeo"
              help="e.g. free consultation — clear factual claim."
            >
              <input
                className={inputClass}
                value={home.howWeWork.note}
                onChange={(e) => patchHow({ note: e.target.value })}
              />
            </Field>
          </div>
        </div>
        <div className="space-y-2 border-t border-tone-line pt-2.5">
          {home.howWeWork.steps.map((step, index) => (
            <div
              key={index}
              className="grid gap-2 rounded-lg border border-tone-line bg-white p-2.5 sm:grid-cols-2"
            >
              <p className="text-[11px] font-semibold text-[var(--cms-blue)] sm:col-span-2">
                Step {index + 1}
              </p>
              <Field label="Title">
                <input
                  className={inputClass}
                  value={step.title}
                  onChange={(e) => {
                    const steps = home.howWeWork.steps.map((item, i) =>
                      i === index ? { ...item, title: e.target.value } : item,
                    );
                    patchHow({ steps });
                  }}
                />
              </Field>
              <Field label="Timeframe" tag="aeo">
                <input
                  className={inputClass}
                  value={step.timeframe}
                  onChange={(e) => {
                    const steps = home.howWeWork.steps.map((item, i) =>
                      i === index ? { ...item, timeframe: e.target.value } : item,
                    );
                    patchHow({ steps });
                  }}
                />
              </Field>
              <div className="sm:col-span-2">
                <Field label="Body" tag="aeo">
                  <textarea
                    className={textareaClass}
                    value={step.body}
                    onChange={(e) => {
                      const steps = home.howWeWork.steps.map((item, i) =>
                        i === index ? { ...item, body: e.target.value } : item,
                      );
                      patchHow({ steps });
                    }}
                  />
                </Field>
              </div>
              <div className="sm:col-span-2">
                <Field label="Who does it">
                  <input
                    className={inputClass}
                    value={step.who}
                    onChange={(e) => {
                      const steps = home.howWeWork.steps.map((item, i) =>
                        i === index ? { ...item, who: e.target.value } : item,
                      );
                      patchHow({ steps });
                    }}
                  />
                </Field>
              </div>
            </div>
          ))}
        </div>
      </EditorPanel>

      <EditorPanel title="Other section headings" defaultOpen={false}>
        <div className="grid gap-2 sm:grid-cols-2">
          <Field label="Case studies heading" tag="seo">
            <input
              className={inputClass}
              value={home.caseProof.heading}
              onChange={(e) => {
                setHome((prev) => ({
                  ...prev,
                  caseProof: { ...prev.caseProof, heading: e.target.value },
                }));
                setDirty(true);
              }}
            />
          </Field>
          <Field label="Case studies accent">
            <input
              className={inputClass}
              value={home.caseProof.accent}
              onChange={(e) => {
                setHome((prev) => ({
                  ...prev,
                  caseProof: { ...prev.caseProof, accent: e.target.value },
                }));
                setDirty(true);
              }}
            />
          </Field>
          <Field label="What we build heading" tag="seo">
            <input
              className={inputClass}
              value={home.whatWeBuild.heading}
              onChange={(e) => {
                setHome((prev) => ({
                  ...prev,
                  whatWeBuild: { ...prev.whatWeBuild, heading: e.target.value },
                }));
                setDirty(true);
              }}
            />
          </Field>
          <Field label="Founders strip heading">
            <input
              className={inputClass}
              value={home.foundersStrip.heading}
              onChange={(e) => {
                setHome((prev) => ({
                  ...prev,
                  foundersStrip: { ...prev.foundersStrip, heading: e.target.value },
                }));
                setDirty(true);
              }}
            />
          </Field>
        </div>
      </EditorPanel>

      <SaveBar dirty={dirty} onSave={save} keys={["homepage"]} />
    </div>
  );
}
