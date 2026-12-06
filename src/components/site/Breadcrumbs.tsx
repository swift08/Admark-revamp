import { Link } from "@tanstack/react-router";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbListNode } from "@/lib/schema";

/* Phones: the link is 44px tall to tap, and the negative margin keeps the row as short as before. */
const CRUMB_LINK =
  "max-sm:-my-3 max-sm:inline-flex max-sm:min-h-11 max-sm:items-center rounded-sm transition-colors hover:text-tone-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ds-outline)]";

/** Routes a crumb can link to. The current page is never a link. */
const LINKABLE = new Set([
  "/",
  "/about",
  "/work",
  "/services",
  "/products",
  "/contact",
  "/careers",
  "/tools",
  "/research",
  "/scan",
  "/privacy",
  "/terms",
  "/sitemap",
]);

type CrumbTo =
  | "/"
  | "/about"
  | "/work"
  | "/services"
  | "/products"
  | "/contact"
  | "/careers"
  | "/tools"
  | "/research"
  | "/scan"
  | "/privacy"
  | "/terms"
  | "/sitemap";

export type BreadcrumbItem = {
  label: string;
  /** Path used in the visible trail and in BreadcrumbList schema. */
  path: string;
};

function isLinkable(path: string): path is CrumbTo {
  return LINKABLE.has(path);
}

/**
 * Home plus the pages passed in. The last item is the current page.
 * Renders the trail and the matching BreadcrumbList schema.
 */
export function Breadcrumbs({ items }: { items: readonly BreadcrumbItem[] }) {
  const trail: BreadcrumbItem[] = [{ label: "Home", path: "/" }, ...items];
  const currentPath = trail[trail.length - 1]?.path ?? "/";

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          ...breadcrumbListNode(
            trail.map((item) => ({ name: item.label, path: item.path })),
            currentPath,
          ),
        }}
      />
      <nav
        aria-label="Breadcrumb"
        className="type-caption mb-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-tone-muted sm:mb-6"
      >
        {trail.map((item, index) => {
          const last = index === trail.length - 1;
          const to = !last && isLinkable(item.path) ? item.path : undefined;
          return (
            <span key={`${item.path}-${index}`} className="inline-flex items-center gap-2">
              {index > 0 ? <span aria-hidden="true">/</span> : null}
              {to ? (
                <Link to={to} className={CRUMB_LINK}>
                  {item.label}
                </Link>
              ) : (
                <span className="text-tone-fg" aria-current={last ? "page" : undefined}>
                  {item.label}
                </span>
              )}
            </span>
          );
        })}
      </nav>
    </>
  );
}
