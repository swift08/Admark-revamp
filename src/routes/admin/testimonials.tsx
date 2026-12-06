import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  Field,
  SaveBar,
  TagLegend,
  checkLabelClass,
  ghostBtnClass,
  inputClass,
  pageLeadClass,
  pageStackClass,
  pageTitleClass,
  panelClass,
  textareaClass,
} from "@/components/cms/fields";
import {
  ItemTools,
  bySortOrder,
  confirmDelete,
  moveItem,
  nextSortOrder,
} from "@/components/cms/list-tools";
import { loadCmsSnapshot, saveCmsModules, type SaveMode } from "@/cms/store";
import type { CmsTestimonial } from "@/cms/types";

export const Route = createFileRoute("/admin/testimonials")({
  component: TestimonialsAdmin,
});

function percent(value: number) {
  return Math.round(value * 100);
}

function fromPercent(value: string) {
  const next = Number(value);
  if (!Number.isFinite(next)) return 0;
  return Math.min(100, Math.max(0, next)) / 100;
}

function TestimonialsAdmin() {
  const initial = useMemo(() => bySortOrder(loadCmsSnapshot().testimonials), []);
  const [stories, setStories] = useState<CmsTestimonial[]>(initial);
  const [dirty, setDirty] = useState(false);

  function change(next: CmsTestimonial[]) {
    setStories(next);
    setDirty(true);
  }

  function update(id: string, patch: Partial<CmsTestimonial>) {
    change(stories.map((story) => (story.id === id ? { ...story, ...patch } : story)));
  }

  function addStory() {
    change([
      ...stories,
      {
        id: `story-${Date.now()}`,
        name: "",
        role: "Client",
        quote: "",
        img: "",
        fx: 0.5,
        fy: 0.12,
        published: false,
        sortOrder: nextSortOrder(stories),
      },
    ]);
  }

  function removeStory(story: CmsTestimonial) {
    if (!confirmDelete(`the story from "${story.name || "untitled"}"`)) return;
    change(stories.filter((item) => item.id !== story.id));
  }

  async function save(mode: SaveMode) {
    await saveCmsModules({ testimonials: stories }, mode);
    setDirty(false);
  }

  return (
    <div className={pageStackClass}>
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1 className={pageTitleClass}>Testimonials</h1>
          <p className={pageLeadClass}>
            The circles under “Real results.” on the homepage. Only stories marked Show on the site
            appear, in this order.
          </p>
        </div>
        <button type="button" className={ghostBtnClass} onClick={addStory}>
          Add story
        </button>
      </div>
      <TagLegend />
      <ul className="space-y-2.5">
        {stories.map((story, index) => (
          <li key={story.id} className={panelClass}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-medium text-tone-fg">{story.name || "Untitled story"}</p>
              <div className="flex items-center gap-2">
                <label className={checkLabelClass}>
                  <input
                    type="checkbox"
                    className="ds-check"
                    checked={story.published}
                    onChange={(e) => update(story.id, { published: e.target.checked })}
                  />
                  Show on the site
                </label>
                <ItemTools
                  index={index}
                  count={stories.length}
                  onMove={(by) => change(moveItem(stories, index, by))}
                  onDelete={() => removeStory(story)}
                  deleteLabel="Delete story"
                />
              </div>
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              <Field label="Name">
                <input
                  className={inputClass}
                  value={story.name}
                  onChange={(e) => update(story.id, { name: e.target.value })}
                />
              </Field>
              <Field label="Role" help="Place or relationship, such as Mysuru or Client.">
                <input
                  className={inputClass}
                  value={story.role}
                  onChange={(e) => update(story.id, { role: e.target.value })}
                />
              </Field>
              <div className="sm:col-span-2">
                <Field label="Quote">
                  <textarea
                    className={textareaClass}
                    value={story.quote}
                    onChange={(e) => update(story.id, { quote: e.target.value })}
                  />
                </Field>
              </div>
              <div className="sm:col-span-2">
                <Field
                  label="Image path"
                  help="Optional screenshot, such as /work/vivid-preview.webp. Blank shows a plain page sketch."
                >
                  <input
                    className={inputClass}
                    value={story.img ?? ""}
                    onChange={(e) => update(story.id, { img: e.target.value })}
                  />
                </Field>
              </div>
              <Field
                label="Horizontal position"
                help="0 is the left edge, 100 is the right. Leave the middle clear for the quote."
              >
                <input
                  type="number"
                  min={0}
                  max={100}
                  className={inputClass}
                  value={percent(story.fx)}
                  onChange={(e) => update(story.id, { fx: fromPercent(e.target.value) })}
                />
              </Field>
              <Field label="Vertical position" help="0 is the top of the stage, 100 is the bottom.">
                <input
                  type="number"
                  min={0}
                  max={100}
                  className={inputClass}
                  value={percent(story.fy)}
                  onChange={(e) => update(story.id, { fy: fromPercent(e.target.value) })}
                />
              </Field>
            </div>
          </li>
        ))}
      </ul>
      <SaveBar
        dirty={dirty}
        onSave={save}
        keys={["testimonials"]}
        note="Published stories appear as the drifting circles on the homepage."
      />
    </div>
  );
}
