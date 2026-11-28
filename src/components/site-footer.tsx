import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { toast } from "sonner";
import { LEVELS, SITE_NAME } from "@/lib/levels.ts";

function SocialIcon({ path }: { path: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="size-4"
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  );
}

const ICONS = {
  facebook:
    "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
  instagram:
    "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z",
  x: "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z",
  linkedin:
    "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  youtube:
    "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
} as const;

const SOCIALS = [
  {
    label: "Facebook",
    icon: ICONS.facebook,
    href: "https://facebook.com/akademikstudy",
  },
  {
    label: "Instagram",
    icon: ICONS.instagram,
    href: "https://instagram.com/akademikstudy",
  },
  { label: "X (Twitter)", icon: ICONS.x, href: "https://x.com/akademikstudy" },
  {
    label: "LinkedIn",
    icon: ICONS.linkedin,
    href: "https://linkedin.com/company/akademikstudy",
  },
  {
    label: "YouTube",
    icon: ICONS.youtube,
    href: "https://youtube.com/@akademikstudy",
  },
];

const COMPANY_LINKS = [
  { label: "Pricing", href: "/pricing" },
  { label: "About Us", href: "/about" },
  { label: "Careers", href: "/careers" },
  { label: "Blog", href: "/blog" },
  { label: "Partners", href: "/partners" },
  { label: "Contact", href: "/contact" },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Cookie Policy", href: "/cookie-policy" },
];

function FooterHeading({ children }: { children: string }) {
  return <h3 className="text-sm font-semibold text-foreground">{children}</h3>;
}

function FooterLink({ label, href }: { label: string; href: string }) {
  const className =
    "cursor-pointer text-sm text-muted-foreground transition hover:text-foreground";
  if (href.startsWith("/")) {
    return (
      <Link to={href} className={className}>
        {label}
      </Link>
    );
  }
  return (
    <a href={href} className={className}>
      {label}
    </a>
  );
}

export default function SiteFooter() {
  const [email, setEmail] = useState("");

  const subscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) {
      toast.error("Please enter a valid email address.");
      return;
    }
    toast.success("Thanks for subscribing to the Akademik Study newsletter!");
    setEmail("");
  };

  return (
    <footer className="border-t bg-muted/30">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand + social */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex cursor-pointer items-center gap-2">
              <img
                src="/brand/logo-128.png"
                alt=""
                width={32}
                height={32}
                className="size-8"
              />
              <span className="font-serif text-xl font-semibold tracking-tight">
                {SITE_NAME}
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">
              Aligned to KICD CBE curriculum designs and KNEC assessment.
              Practice concepts one at a time with lessons and examiner-style
              markschemes.
            </p>
            <div className="mt-5 flex gap-2">
              {SOCIALS.map(({ label, icon, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noreferrer"
                  className="flex size-9 cursor-pointer items-center justify-center rounded-full border bg-background text-muted-foreground transition hover:border-primary hover:text-primary"
                >
                  <SocialIcon path={icon} />
                </a>
              ))}
            </div>

            <div className="mt-6 border-t pt-6">
              <FooterHeading>Newsletter</FooterHeading>
              <p className="mt-3 text-sm text-muted-foreground">
                Get study tips, new content alerts and exam updates straight to
                your inbox.
              </p>
              <form onSubmit={subscribe} className="mt-4 flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="h-9 w-full min-w-0 rounded-md border bg-background px-3 text-sm outline-none placeholder:text-muted-foreground focus:border-primary"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-md bg-primary px-3 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
                >
                  <Send className="size-4" />
                  <span className="hidden sm:inline">Subscribe</span>
                </button>
              </form>
            </div>
          </div>

          {/* Company */}
          <div>
            <FooterHeading>Company</FooterHeading>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-1">
              {COMPANY_LINKS.map((l) => (
                <li key={l.label}>
                  <FooterLink label={l.label} href={l.href} />
                </li>
              ))}
            </ul>
          </div>

          {/* Academic */}
          <div>
            <FooterHeading>Academic</FooterHeading>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-1">
              <li>
                <FooterLink label="CBE Pathway" href="/cbe-pathway" />
              </li>
              <li>
                <FooterLink label="KCSE Pathway" href="/kcse-pathway" />
              </li>
              <li>
                <FooterLink label="STEM Pathway" href="/stem-pathway" />
              </li>
              {LEVELS.map((l) => (
                <li key={l.slug}>
                  <FooterLink label={l.name} href={`/${l.slug}`} />
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <FooterHeading>Legal</FooterHeading>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-1">
              {LEGAL_LINKS.map((l) => (
                <li key={l.label}>
                  <FooterLink label={l.label} href={l.href} />
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact strip */}
        <div className="mt-10 grid gap-4 rounded-xl border bg-background p-5 text-sm text-muted-foreground sm:grid-cols-3">
          <a
            href="mailto:hello@akademik.study"
            className="flex cursor-pointer items-center gap-2 hover:text-foreground"
          >
            <Mail className="size-4 shrink-0" /> hello@akademik.study
          </a>
          <a
            href="tel:+254143328640"
            className="flex cursor-pointer items-center gap-2 hover:text-foreground"
          >
            <Phone className="size-4 shrink-0" /> +254143328640
          </a>
          <p className="flex items-center gap-2">
            <MapPin className="size-4 shrink-0" /> Nairobi, Kenya
          </p>
        </div>
      </div>

      <div className="border-t">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
          </p>
          <p>
            Aligned to KICD CBE curriculum designs and KNEC assessment. Powered
            by{" "}
            <span className="font-medium text-foreground">
              Akademik Scholars
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
