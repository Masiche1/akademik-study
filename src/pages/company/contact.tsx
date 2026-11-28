import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { useMutation } from "convex/react";
import {
  Building2,
  Clock,
  Landmark,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  Wallet,
} from "lucide-react";
import { toast } from "sonner";
import { api } from "@/convex/_generated/api.js";
import { SITE_NAME } from "@/lib/levels.ts";
import { useSeo } from "@/hooks/use-seo.ts";
import { Button } from "@/components/ui/button.tsx";
import { Input } from "@/components/ui/input.tsx";
import { Label } from "@/components/ui/label.tsx";
import { Textarea } from "@/components/ui/textarea.tsx";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select.tsx";
import { errorMessage } from "@/lib/errors.ts";

const CHANNELS = [
  {
    icon: Wallet,
    title: "Plans & payments",
    body: "Questions about subscriptions, M-Pesa payments, receipts or refunds.",
    email: "billing@akademik.study",
    subject: "Billing enquiry",
  },
  {
    icon: Building2,
    title: "Schools & institutions",
    body: "Licensing, bulk pricing, pilots, teacher dashboards and school reports.",
    email: "schools@akademik.study",
    subject: "School licensing enquiry",
  },
  {
    icon: Landmark,
    title: "Content & curriculum",
    body: "Report a question error, suggest content, or ask about curriculum coverage.",
    email: "hello@akademik.study",
    subject: "Content enquiry",
  },
];

type Topic = "general" | "billing" | "schools" | "content";
const TOPICS: { value: Topic; label: string }[] = [
  { value: "general", label: "General enquiry" },
  { value: "billing", label: "Plans, payments & billing" },
  { value: "schools", label: "Schools & licensing" },
  { value: "content", label: "Content & curriculum" },
];

export default function ContactPage() {
  useSeo({
    title: `Contact · ${SITE_NAME}`,
    description: `Get in touch with the Akademik Study team — support, schools, billing and partnerships.`,
    path: "/contact",
  });

  const submit = useMutation(api.contact.submit);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState<Topic>("general");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      await submit({ name, email, topic, message });
      setSent(true);
      setName("");
      setEmail("");
      setMessage("");
      setTopic("general");
      toast.success("Message sent — we\u2019ll get back to you soon.");
    } catch (err) {
      toast.error(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <nav className="mb-4 flex items-center gap-1 text-sm text-muted-foreground">
        <Link to="/" className="cursor-pointer hover:text-foreground">
          Home
        </Link>
        <span className="text-foreground">/ Contact</span>
      </nav>
      <article className="space-y-6">
        <header>
          <h1 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
            Contact us
          </h1>
          <p className="mt-2 text-muted-foreground">
            We&apos;re happy to help — learners, parents, teachers and schools.
          </p>
        </header>

        <div className="grid gap-4 sm:grid-cols-3">
          {CHANNELS.map((c) => (
            <div
              key={c.title}
              className="flex flex-col rounded-2xl border bg-card p-5"
            >
              <span className="flex size-10 items-center justify-center rounded-xl bg-secondary">
                <c.icon className="size-5 text-primary" />
              </span>
              <h2 className="pt-3 font-semibold">{c.title}</h2>
              <p className="pt-1 flex-1 text-sm text-muted-foreground">
                {c.body}
              </p>
              <a
                href={`mailto:${c.email}?subject=${encodeURIComponent(c.subject)}`}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline"
              >
                <Mail className="size-4" /> {c.email}
              </a>
            </div>
          ))}
        </div>

        <form
          onSubmit={onSubmit}
          className="space-y-4 rounded-2xl border bg-card p-6"
        >
          <div>
            <h2 className="font-serif text-xl font-semibold">
              Send us a message
            </h2>
            <p className="pt-1 text-sm text-muted-foreground">
              We typically reply within one business day.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="contact-name">Name</Label>
              <Input
                id="contact-name"
                required
                minLength={2}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="contact-email">Email</Label>
              <Input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label>Topic</Label>
            <Select value={topic} onValueChange={(v) => setTopic(v as Topic)}>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {TOPICS.map((t) => (
                  <SelectItem key={t.value} value={t.value}>
                    {t.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="contact-message">Message</Label>
            <Textarea
              id="contact-message"
              required
              minLength={10}
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="How can we help?"
            />
          </div>
          <Button type="submit" disabled={busy || sent} className="cursor-pointer">
            {busy ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <Send className="size-4" />
            )}
            {sent ? "Message sent" : "Send message"}
          </Button>
          {sent && (
            <p className="text-sm text-chart-3">
              Thanks — your message is in our inbox.
            </p>
          )}
        </form>

        <div className="rounded-2xl border bg-muted/40 p-5">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-sm">
            <span className="flex items-center gap-2">
              <Phone className="size-4 text-primary" />
              <a
                href="tel:+254143328640"
                className="cursor-pointer hover:underline"
              >
                +254 143 328 640
              </a>
            </span>
            <span className="flex items-center gap-2">
              <Mail className="size-4 text-primary" />
              <a
                href="mailto:hello@akademik.study"
                className="cursor-pointer hover:underline"
              >
                hello@akademik.study
              </a>
            </span>
            <span className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="size-4 text-primary" /> Nairobi, Kenya
            </span>
            <span className="flex items-center gap-2 text-muted-foreground">
              <Clock className="size-4 text-primary" /> Mon–Fri, 8:00–17:00 EAT
            </span>
          </div>
        </div>

        <div className="rounded-xl border bg-muted/40 p-5">
          <h2 className="font-semibold">Looking at plans?</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            See{" "}
            <Link
              to="/pricing"
              className="cursor-pointer text-primary underline underline-offset-4"
            >
              pricing
            </Link>{" "}
            for learner, family and school options — or pick &quot;Schools &amp;
            licensing&quot; above for a tailored quote.
          </p>
        </div>
      </article>
    </div>
  );
}
