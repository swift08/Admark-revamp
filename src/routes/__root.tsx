import {
  Outlet,
  Link,
  createRootRoute,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect } from "react";

import { PageShell } from "@/components/site/PageShell";
import { WhatsAppFloat } from "@/components/site/WhatsAppFloat";
import { Button, CONTACT_HREF, Eyebrow, Heading, Section } from "@/components/system";
import { GtmNoscript } from "@/components/analytics/GoogleTagManager";
import { GtmRouteTracker } from "@/components/analytics/GtmRouteTracker";
import { CmsProvider } from "@/cms/CmsProvider";
import { ensureCmsSnapshot } from "@/cms/ssr";
import { captureAttribution } from "@/lib/attribution";
import { GTM_ID, getGtmBootstrapScript, isGtmConfigured } from "@/lib/gtm";
import { ogImageTags } from "@/lib/seo";
import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <PageShell>
      <Section id="not-found" label="Page not found" tone="light" pad="roomy" cta={false}>
        <Eyebrow>404</Eyebrow>
        <Heading
          size="display"
          as="h1"
          text="This page doesn't exist."
          accent="doesn't exist."
          className="mt-4"
        />
        <p className="type-body-lg mt-5 max-w-xl text-tone-muted">
          It may have moved. Try one of these instead.
        </p>
        <div className="ds-btn-row mt-8">
          <Button to="/services">See our services</Button>
          <Button variant="secondary" to="/work">
            Our work
          </Button>
          <Button variant="secondary" href={CONTACT_HREF}>
            Contact us
          </Button>
        </div>
      </Section>
    </PageShell>
  );
}

function ErrorComponent({ reset }: ErrorComponentProps) {
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  // Published CMS content, read on the server so it is in the first HTML and reused by the browser.
  loader: async () => ({ cms: await ensureCmsSnapshot() }),
  staleTime: Infinity,
  head: ({ matches }) => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#E30102" },
      { title: "Admark Digitals | Business Technology Consultancy in Mysuru" },
      ...(matches.some((m) => m.status === "notFound" || m._notFound)
        ? [{ title: "Page not found | Admark Digitals" }, { name: "robots", content: "noindex" }]
        : []),
      {
        name: "description",
        content:
          "Admark Digitals helps businesses solve operational challenges through custom software, AI automation, web applications and business technology consulting.",
      },
      { name: "author", content: "Admark Digitals" },
      { name: "msvalidate.01", content: "C77814824434DACBDFBF0C5DE99AC3B9" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      // Site-wide default share image; money pages override via ogImageTags(...).
      ...ogImageTags(),
    ],
    links: [
      { rel: "icon", type: "image/png", href: "/icon-192.png", sizes: "192x192" },
      { rel: "icon", type: "image/png", href: "/favicon-32.png", sizes: "32x32" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png", sizes: "180x180" },
      { rel: "manifest", href: "/manifest.webmanifest" },
      { rel: "alternate", href: "https://www.admarkdigitals.com/", hrefLang: "en" },
      { rel: "alternate", href: "https://www.admarkdigitals.com/", hrefLang: "x-default" },
      { rel: "stylesheet", href: appCss },
      // Self-hosted fonts (see styles.css). The two latin files cover all the text, so start them now.
      {
        rel: "preload",
        href: "/fonts/bricolage-latin.woff2",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      {
        rel: "preload",
        href: "/fonts/dm-sans-latin.woff2",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      ...(isGtmConfigured()
        ? [{ rel: "preconnect", href: "https://www.googletagmanager.com" as const }]
        : []),
    ],
    scripts:
      isGtmConfigured() && GTM_ID
        ? [
            {
              children: getGtmBootstrapScript(GTM_ID),
            },
          ]
        : undefined,
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <GtmNoscript />
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const search = useRouterState({ select: (state) => state.location.searchStr });
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const isAdmin = pathname.startsWith("/admin");
  const { cms } = Route.useLoaderData();

  // Ad attribution (utm_*, gclid, fbclid): saved on whatever page the visitor lands on, so it
  // survives a first hop to /work or /about before they reach the contact form.
  useEffect(() => {
    captureAttribution();
  }, [search]);

  return (
    <CmsProvider initial={cms}>
      <GtmRouteTracker />
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
      {isAdmin ? null : <WhatsAppFloat />}
    </CmsProvider>
  );
}
