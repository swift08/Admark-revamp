import { Link, type LinkProps } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { MouseEventHandler, ReactNode } from "react";
import { CTA } from "@/components/system/cta";
import { WhatsAppIcon } from "@/components/system/WhatsAppIcon";
import { CONTACT_WHATSAPP_URL } from "@/lib/contact";
import { pushContactClick, pushCtaClick } from "@/lib/gtm";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "whatsapp";

type CommonProps = {
  variant?: ButtonVariant;
  /** Show the arrow. Defaults to true for primary only. */
  arrow?: boolean;
  className?: string;
  children: ReactNode;
};

type RouteButtonProps = CommonProps & {
  /** Internal route, type-checked against the router. */
  to: LinkProps["to"];
  /** Route params for dynamic routes, e.g. to="/services/$slug" params={{ slug: "x" }}. */
  params?: LinkProps["params"];
  href?: never;
  onClick?: never;
};

type AnchorButtonProps = CommonProps & {
  /** Hash, external, mailto or tel link. WhatsApp defaults to the site number. */
  href?: string;
  to?: never;
  params?: never;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};

type ActionButtonProps = CommonProps & {
  href?: never;
  to?: never;
  params?: never;
  type?: "button" | "submit";
  /** Disables the button and marks it busy, e.g. while a form is being handed off. */
  disabled?: boolean;
  onClick?: MouseEventHandler<HTMLButtonElement>;
};

export type ButtonProps = RouteButtonProps | AnchorButtonProps | ActionButtonProps;

/**
 * One size, three variants.
 * - primary: black pill with arrow. Flips to a white pill inside dark and red sections.
 * - secondary: outlined pill, colours follow the section tone.
 * - whatsapp: green pill with the WhatsApp mark. Label stays ink (white fails contrast on green).
 */
export function Button(props: ButtonProps) {
  const { variant = "primary", className, children } = props;
  const arrow = props.arrow ?? variant === "primary";
  const classes = cn("ds-btn", `ds-btn--${variant}`, className);
  const content = (
    <>
      {variant === "whatsapp" ? <WhatsAppIcon /> : null}
      {children}
      {arrow ? <ArrowUpRight aria-hidden /> : null}
    </>
  );

  if (props.to !== undefined) {
    return (
      <Link to={props.to} params={props.params} className={classes}>
        {content}
      </Link>
    );
  }

  if (variant === "whatsapp" || props.href !== undefined) {
    const href = props.href ?? CONTACT_WHATSAPP_URL;
    const external = /^https?:\/\//.test(href);
    const labelText = typeof children === "string" ? children : undefined;
    const handleClick: MouseEventHandler<HTMLAnchorElement> = (event) => {
      if (variant === "whatsapp") {
        pushContactClick("whatsapp", "button");
      } else if (href.startsWith("mailto:")) {
        pushContactClick("email", "button");
      } else if (href.startsWith("tel:")) {
        pushContactClick("phone", "button");
      } else if (variant === "primary" && labelText) {
        pushCtaClick(labelText, href);
      }
      (props as AnchorButtonProps).onClick?.(event);
    };
    return (
      <a
        href={href}
        className={classes}
        onClick={handleClick}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {content}
      </a>
    );
  }

  const action = props as ActionButtonProps;
  return (
    <button
      type={action.type ?? "button"}
      className={classes}
      onClick={action.onClick}
      disabled={action.disabled}
      aria-busy={action.disabled || undefined}
    >
      {content}
    </button>
  );
}

/** Primary CTA. Fixed label "Book a Free Consultation", goes to the project enquiry on /contact. */
export function GetQuoteButton({ className }: { className?: string }) {
  return (
    <Button href={CTA.primary.href} className={className}>
      {CTA.primary.label}
    </Button>
  );
}

/** Secondary CTA. Fixed label "See Our Work", goes to /work. */
export function SeeWorkButton({ className }: { className?: string }) {
  return (
    <Button variant="secondary" to={CTA.secondary.to} className={className}>
      {CTA.secondary.label}
    </Button>
  );
}
