import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { useState, type ComponentType, type ReactNode } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Brain,
  Briefcase,
  CheckCircle2,
  Code,
  Cpu,
  Database,
  MessageSquare,
  RefreshCw,
  Shield,
  Smartphone,
  Target,
  Users,
  Zap,
} from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageShell } from "@/components/site/PageShell";
import { Button, Eyebrow, Section } from "@/components/system";
import { getScanProfileBySlug } from "@/data/scan-profiles";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/scan/$slug")({
  loader: ({ params }) => {
    const profile = getScanProfileBySlug(params.slug);
    if (!profile) throw notFound();
    return profile;
  },
  head: ({ loaderData }) => ({
    meta: [
      { name: "robots", content: "index, follow" },
      {
        title: `${loaderData?.name || "Team"} - ${loaderData?.role || "Leadership"} | AdMark Digitals & REXU`,
      },
      {
        name: "description",
        content:
          loaderData?.description ||
          "Connect with the AdMark Digitals and REXU leadership team.",
      },
    ],
    links: loaderData
      ? [{ rel: "canonical", href: `https://www.admarkdigitals.com/scan/${loaderData.slug}` }]
      : undefined,
  }),
  component: ScanProfilePage,
});

type Venture = "admark" | "rexu";
type Icon = ComponentType<{ className?: string; strokeWidth?: number }>;

const VENTURES: { id: Venture; label: string }[] = [
  { id: "admark", label: "AdMark Digitals" },
  { id: "rexu", label: "REXU" },
];

const ADMARK_SERVICES: { icon: Icon; title: string; desc: string }[] = [
  {
    icon: Briefcase,
    title: "Business Consultancy",
    desc: "We use data, analytics, and strategic insights to help businesses understand opportunities, improve performance, and accelerate growth.",
  },
  {
    icon: Code,
    title: "Web Development",
    desc: "We build fast, responsive, scalable, and conversion-focused websites tailored to business goals and exceptional user experience.",
  },
  {
    icon: Smartphone,
    title: "App Development",
    desc: "From idea to launch, we build powerful Android and iOS mobile applications that help businesses engage users and scale effectively.",
  },
  {
    icon: Cpu,
    title: "Custom Software Development",
    desc: "Custom software solutions designed specifically for business operations, efficiency, scalability, and long-term growth.",
  },
  {
    icon: RefreshCw,
    title: "Automations",
    desc: "We automate repetitive workflows and manual business operations to save time, reduce effort, and boost productivity significantly.",
  },
  {
    icon: MessageSquare,
    title: "WhatsApp Chat Agents",
    desc: "Smart WhatsApp chat agents that engage customers, answer queries, generate leads, and automate conversations 24/7.",
  },
  {
    icon: Database,
    title: "SaaS Development",
    desc: "Scalable SaaS platforms built according to your business requirements, workflows, and customer needs for sustainable growth.",
  },
  {
    icon: Brain,
    title: "AI & ML Solutions",
    desc: "We design, train, and deploy intelligent AI/ML models to solve real-world business problems and unlock powerful automation.",
  },
  {
    icon: Users,
    title: "Tech Workforce",
    desc: "Skilled and vetted tech professionals tailored to your requirements — developers, designers, QA engineers, DevOps, and project managers.",
  },
];

const REXU_FEATURES: { icon: Icon; title: string; desc: string }[] = [
  {
    icon: Shield,
    title: "Safety First",
    desc: "Advanced emergency response systems for personal and public safety.",
  },
  {
    icon: Zap,
    title: "Smart Technology",
    desc: "AI-powered intelligent safety solutions for rapid response.",
  },
  {
    icon: Target,
    title: "Digital Identity",
    desc: "Secure digital identity and emergency access management.",
  },
];

const REXU_B2B = [
  "Central dashboard for fleet visibility",
  "Bulk QR safety identities",
  "Strengthen workplace accountability",
  "Real-time driver assignment",
  "Instant emergency tracking",
  "Seamless organizational scaling",
  "Cost-effective safety management",
];

const REXU_D2C = [
  "Instant emergency alerts via QR",
  "Share vital medical details securely",
  "No tracking or surveillance",
  "Protect children & elderly",
  "Simple setup in seconds",
  "Works with any smartphone camera",
  "Peace of mind everywhere",
];

const REXU_KEY_FEATURES = [
  "Emergency response system with instant alerts",
  "Digital identity verification and management",
  "Smart safety monitoring and tracking",
  "AI-powered threat detection and prevention",
  "Integrated emergency services coordination",
];

function ExternalLinkButton({
  href,
  variant = "primary",
  children,
}: {
  href: string;
  variant?: "primary" | "secondary";
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={cn("ds-btn", `ds-btn--${variant}`)}
    >
      {children}
      <ArrowUpRight aria-hidden />
    </a>
  );
}

function FeatureList({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-tone-accent" aria-hidden />
          <span className="type-body text-tone-fg">{item}</span>
        </li>
      ))}
    </ul>
  );
}

function ScanProfilePage() {
  const profile = Route.useLoaderData();
  const [venture, setVenture] = useState<Venture>("admark");
  const whatsappHref = profile.whatsapp ? `https://wa.me/${profile.whatsapp}` : undefined;
  const phoneHref = profile.phone ? `tel:${profile.phone}` : undefined;
  const emailHref = profile.email ? `mailto:${profile.email}` : undefined;
  const personId = `https://admarkdigitals.com/#${profile.slug}`;

  const scanSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: profile.name,
        jobTitle: profile.role,
        description: profile.description,
        url: `https://admarkdigitals.com/scan/${profile.slug}`,
        ...(profile.linkedin ? { sameAs: [profile.linkedin] } : {}),
        ...(profile.email ? { email: profile.email } : {}),
        ...(profile.phone ? { telephone: profile.phone } : {}),
      },
      {
        "@type": "SoftwareApplication",
        name: "REXU",
        applicationCategory: "SafetyApplication",
        operatingSystem: "All",
        description:
          "Emergency safety technology, QR emergency platform, and fleet safety software in India.",
        url: "https://rexu.in",
        author: { "@id": personId },
      },
    ],
  };

  return (
    <PageShell>
      <JsonLd data={scanSchema} />

      <Section id="profile" label={profile.name} tone="light" pad="roomy" cta={false}>
        <nav aria-label="Breadcrumb" className="type-caption flex items-center gap-2 text-tone-muted">
          <Link to="/scan" className="inline-flex items-center gap-1.5 hover:text-tone-fg">
            <ArrowLeft className="size-4" aria-hidden />
            Team
          </Link>
          <span aria-hidden>/</span>
          <span className="text-tone-fg" aria-current="page">
            {profile.name}
          </span>
        </nav>

        <div className="mt-8 grid items-start gap-10 lg:grid-cols-[minmax(0,360px)_minmax(0,1fr)] lg:gap-16">
          <div className="overflow-hidden rounded-card border border-tone-line bg-white">
            {profile.image ? (
              <img
                src={profile.image}
                alt={profile.name}
                width={800}
                height={1000}
                decoding="async"
                className="aspect-[4/5] w-full object-cover object-top"
              />
            ) : (
              <div
                aria-hidden
                className="font-display flex aspect-[4/5] items-center justify-center bg-black/5 text-6xl font-bold text-tone-muted"
              >
                {profile.initials}
              </div>
            )}
          </div>

          <div>
            <Eyebrow>{profile.role}</Eyebrow>
            <h1 className="type-display mt-4 text-tone-fg">{profile.name}</h1>
            <p className="type-body-lg mt-5 max-w-2xl text-tone-muted">{profile.description}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              {whatsappHref ? (
                <Button variant="whatsapp" href={whatsappHref}>
                  WhatsApp
                </Button>
              ) : null}
              {phoneHref ? (
                <Button variant="secondary" href={phoneHref} arrow={false}>
                  Call
                </Button>
              ) : null}
              {emailHref ? (
                <Button variant="secondary" href={emailHref} arrow={false}>
                  Email
                </Button>
              ) : null}
              {profile.linkedin ? (
                <ExternalLinkButton href={profile.linkedin} variant="secondary">
                  LinkedIn
                </ExternalLinkButton>
              ) : null}
            </div>
          </div>
        </div>
      </Section>

      <Section id="ventures" label="Ventures" tone="tint" pad="roomy" cta={false}>
        <div role="group" aria-label="Choose a venture" className="flex flex-wrap gap-3">
          {VENTURES.map((item) => {
            const active = venture === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setVenture(item.id)}
                className={cn(
                  "type-caption inline-flex min-h-11 items-center rounded-full border px-5 font-medium transition-colors",
                  active
                    ? "border-tone-fg bg-tone-fg text-tone-bg"
                    : "border-tone-line bg-white text-tone-fg hover:border-tone-fg/40",
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {venture === "admark" ? (
          <div className="mt-10">
            <div className="max-w-3xl">
              <h2 className="type-h2 text-tone-fg">AdMark Digitals</h2>
              <p className="type-body-lg mt-4 text-tone-muted">
                A research-first digital solutions company helping businesses establish, scale, and
                modernize their digital presence through technology, branding, and innovation.
              </p>
            </div>

            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {ADMARK_SERVICES.map((service) => (
                <li
                  key={service.title}
                  className="rounded-card border border-tone-line bg-white p-6 sm:p-7"
                >
                  <service.icon className="size-7 text-tone-accent" strokeWidth={1.5} aria-hidden />
                  <h3 className="type-h3 mt-4 text-tone-fg">{service.title}</h3>
                  <p className="type-body mt-2 text-tone-muted">{service.desc}</p>
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <ExternalLinkButton href="https://admarkdigitals.com">Visit AdMark website</ExternalLinkButton>
            </div>
          </div>
        ) : (
          <div className="mt-10">
            <div className="max-w-3xl">
              <h2 className="type-h2 text-tone-fg">REXU</h2>
              <p className="type-body-lg mt-4 text-tone-muted">
                A technology-driven emergency safety and smart response platform designed to improve
                personal and public safety through digital identity, emergency access systems, and
                intelligent safety innovations.
              </p>
            </div>

            <ul className="mt-10 grid gap-4 sm:grid-cols-3">
              {REXU_FEATURES.map((feature) => (
                <li key={feature.title} className="rounded-card border border-tone-line bg-white p-6">
                  <feature.icon className="size-7 text-tone-accent" strokeWidth={1.5} aria-hidden />
                  <h3 className="type-h3 mt-4 text-tone-fg">{feature.title}</h3>
                  <p className="type-body mt-2 text-tone-muted">{feature.desc}</p>
                </li>
              ))}
            </ul>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <article className="rounded-card border border-tone-line bg-white p-6 sm:p-7">
                <div className="flex items-center gap-3">
                  <Briefcase className="size-6 text-tone-accent" aria-hidden />
                  <h3 className="type-h3 text-tone-fg">Businesses &amp; Fleets (B2B)</h3>
                </div>
                <p className="type-body mt-4 text-tone-muted">
                  Safety and accountability at scale. REXU helps transport operators manage driver
                  profiles and improve emergency response from one centralized platform.
                </p>
                <FeatureList items={REXU_B2B} />
              </article>

              <article className="rounded-card border border-tone-line bg-white p-6 sm:p-7">
                <div className="flex items-center gap-3">
                  <Users className="size-6 text-tone-accent" aria-hidden />
                  <h3 className="type-h3 text-tone-fg">Individuals &amp; Families (D2C)</h3>
                </div>
                <p className="type-body mt-4 text-tone-muted">
                  Your personal digital safety shield. Turn a simple QR into an instant connection to
                  trusted contacts during emergencies without compromising privacy.
                </p>
                <FeatureList items={REXU_D2C} />
              </article>
            </div>

            <article className="mt-6 rounded-card border border-tone-line bg-white p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <Zap className="size-6 text-tone-accent" aria-hidden />
                <h3 className="type-h3 text-tone-fg">Key Features</h3>
              </div>
              <p className="type-body mt-3 text-tone-muted">
                Smart safety monitoring, digital identity, and rapid response systems.
              </p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {REXU_KEY_FEATURES.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-tone-accent" aria-hidden />
                    <span className="type-body text-tone-fg">{feature}</span>
                  </li>
                ))}
              </ul>
            </article>

            <div className="mt-10">
              <ExternalLinkButton href="https://rexu.in">Discover REXU</ExternalLinkButton>
            </div>
          </div>
        )}

        <p className="type-body mt-14 max-w-2xl text-tone-muted">
          For further inquiries or collaboration opportunities, please feel free to reach out via{" "}
          <strong className="font-medium text-tone-fg">Phone</strong>,{" "}
          <strong className="font-medium text-tone-fg">Email</strong>,{" "}
          <strong className="font-medium text-tone-fg">WhatsApp</strong>, or connect on{" "}
          <strong className="font-medium text-tone-fg">LinkedIn</strong>.
        </p>
      </Section>
    </PageShell>
  );
}
