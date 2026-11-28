import { useEffect, useState } from "react";
import { Authenticated, Unauthenticated, useAction, useQuery } from "convex/react";
import { Link } from "react-router-dom";
import { format } from "date-fns";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  GraduationCap,
  Loader2,
  School,
  Smartphone,
  Wallet,
} from "lucide-react";
import { toast } from "sonner";
import { api } from "@/convex/_generated/api.js";
import type { Id } from "@/convex/_generated/dataModel.d.ts";
import { Button } from "@/components/ui/button.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { Input } from "@/components/ui/input.tsx";
import { Label } from "@/components/ui/label.tsx";
import { Skeleton } from "@/components/ui/skeleton.tsx";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog.tsx";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select.tsx";
import { SignInButton } from "@/components/ui/signin.tsx";
import { useAccount } from "@/hooks/use-account.ts";
import { useSeo } from "@/hooks/use-seo.ts";

const money = (currency: string | null | undefined, n: number) =>
  (currency ?? "KES") === "KES"
    ? `KES ${n.toLocaleString()}`
    : `${n.toLocaleString("en-US", {
        minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
        maximumFractionDigits: 2,
      })}`;
const CYCLE_LABEL = {
  monthly: "/month",
  "per-term": "/term",
  annual: "/year",
} as const;

type Plan = {
  planId: Id<"plans"> | null;
  key: string;
  name: string;
  audience: "learner" | "parent" | "school";
  curriculum: string;
  currency?: string | null;
  platform?: "kenya" | "international" | "schools" | null;
  priceKes: number;
  billingCycle: keyof typeof CYCLE_LABEL;
  tagline: string;
  features: string[];
  seats?: number;
  levels: string[];
  highlighted: boolean;
};

const SECTIONS: {
  id: string;
  title: string;
  description: string;
  icon: typeof GraduationCap;
  match: (p: Plan) => boolean;
}[] = [
  {
    id: "kenya",
    title: "Kenyan Learning Platform",
    description: "CBE · KCSE · Interactive learning & exam preparation",
    icon: GraduationCap,
    match: (p) => (p.platform ?? (p.audience === "school" ? "schools" : "kenya")) === "kenya",
  },
  {
    id: "schools",
    title: "Schools & Institutions",
    description: "Whole-school licensing with admin dashboards & reports",
    icon: School,
    match: (p) => (p.platform ?? (p.audience === "school" ? "schools" : "kenya")) === "schools",
  },
];

/* ------------------------------------------------------------------ */
/* M-Pesa payment dialog                                                */
/* ------------------------------------------------------------------ */

function PayDialog({
  plan,
  orgId,
  open,
  onOpenChange,
}: {
  plan: Plan;
  orgId?: Id<"organizations">;
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const pay = useAction(api.billing.payForPlan);
  const [phone, setPhone] = useState("");
  const [paymentId, setPaymentId] = useState<Id<"payments"> | null>(null);
  const [busy, setBusy] = useState(false);

  const status = useQuery(
    api.billing.paymentStatus,
    paymentId ? { paymentId } : "skip",
  );

  useEffect(() => {
    if (status?.status === "success") {
      toast.success("Payment received — your plan is active.", {
        description: status.mpesaReceipt
          ? `M-Pesa receipt ${status.mpesaReceipt}`
          : undefined,
      });
    } else if (status?.status === "failed") {
      toast.error("Payment failed", {
        description: status.resultDesc ?? "Please try again.",
      });
    }
  }, [status]);

  const submit = async () => {
    setBusy(true);
    try {
      const res = await pay({
        planKey: plan.key,
        planId: plan.planId ?? undefined,
        orgId,
        phone,
      });
      setPaymentId(res.paymentId);
      toast.info("Check your phone", {
        description: `Enter your M-Pesa PIN on ${res.phone} to complete payment.`,
      });
    } catch (e) {
      toast.error("Could not start payment", {
        description: e instanceof Error ? e.message : "Try again later.",
      });
    } finally {
      setBusy(false);
    }
  };

  const done = status?.status === "success";
  const failed = status?.status === "failed";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Pay with M-Pesa</DialogTitle>
          <DialogDescription>
            {plan.name} — {money(plan.currency, plan.priceKes)}
            {CYCLE_LABEL[plan.billingCycle]}. An STK push prompt will appear on
            your phone.
          </DialogDescription>
        </DialogHeader>
        {!done && !failed && paymentId === null && (
          <div className="space-y-2">
            <Label htmlFor="mpesa-phone">M-Pesa phone number</Label>
            <Input
              id="mpesa-phone"
              inputMode="tel"
              placeholder="0712 345 678"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>
        )}
        {paymentId !== null && !done && !failed && (
          <div className="flex items-center gap-3 rounded-xl border bg-muted/40 p-4 text-sm">
            <Loader2 className="size-5 animate-spin text-chart-1" />
            <div>
              <p className="font-medium">Waiting for M-Pesa confirmation</p>
              <p className="text-muted-foreground">
                Approve the prompt on your phone. This updates automatically.
              </p>
            </div>
          </div>
        )}
        {done && (
          <div className="flex items-center gap-3 rounded-xl border border-chart-3/40 bg-chart-3/10 p-4 text-sm">
            <BadgeCheck className="size-5 text-chart-3" />
            <div>
              <p className="font-medium">Payment confirmed</p>
              <p className="text-muted-foreground">
                Receipt {status?.mpesaReceipt ?? "—"}
              </p>
            </div>
          </div>
        )}
        {failed && (
          <div className="rounded-xl border border-destructive/40 bg-destructive/10 p-4 text-sm">
            <p className="font-medium">Payment failed</p>
            <p className="text-muted-foreground">
              {status?.resultDesc ?? "The M-Pesa prompt was not completed."}
            </p>
          </div>
        )}
        <DialogFooter>
          <Button
            variant="secondary"
            onClick={() => onOpenChange(false)}
            className="cursor-pointer"
          >
            {done ? "Done" : "Cancel"}
          </Button>
          {!done && (
            <Button
              onClick={submit}
              disabled={busy || phone.replace(/\D/g, "").length < 9}
              className="cursor-pointer"
            >
              {busy ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Smartphone className="size-4" />
              )}
              {paymentId === null ? "Send STK push" : "Retry"}
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/* ------------------------------------------------------------------ */
/* Plan card                                                            */
/* ------------------------------------------------------------------ */

function PlanCard({
  plan,
  orgId,
  onPay,
}: {
  plan: Plan;
  orgId?: Id<"organizations">;
  onPay: (plan: Plan, orgId?: Id<"organizations">) => void;
}) {
  return (
    <article
      className={`flex flex-col rounded-2xl border bg-card p-6 ${
        plan.highlighted ? "border-chart-1 ring-1 ring-chart-1/40" : ""
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-serif text-xl font-semibold">{plan.name}</h3>
          <p className="pt-0.5 text-xs text-muted-foreground">
            {plan.curriculum}
          </p>
        </div>
        {plan.highlighted && <Badge>Popular</Badge>}
      </div>
      <p className="pt-3 text-sm text-muted-foreground">{plan.tagline}</p>
      <p className="pt-4">
        <span className="font-serif text-4xl font-semibold">
          {money(plan.currency, plan.priceKes)}
        </span>
        <span className="text-sm text-muted-foreground">
          {CYCLE_LABEL[plan.billingCycle]}
        </span>
      </p>
      <ul className="flex-1 space-y-2 pt-5 text-sm">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-2">
            <Check className="mt-0.5 size-4 shrink-0 text-chart-3" />
            {f}
          </li>
        ))}
      </ul>
      <Button
        className="mt-6 cursor-pointer"
        variant={plan.highlighted ? "default" : "secondary"}
        onClick={() => onPay(plan, orgId)}
      >
        <Smartphone className="size-4" /> Pay with M-Pesa
      </Button>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Payment history                                                      */
/* ------------------------------------------------------------------ */

const STATUS_STYLE: Record<string, string> = {
  success: "text-chart-3",
  pending: "text-chart-2",
  failed: "text-destructive",
  reversed: "text-muted-foreground",
};

function PaymentHistory() {
  const payments = useQuery(api.billing.myPayments, {});
  if (!payments || payments.length === 0) return null;
  return (
    <section className="space-y-4">
      <h2 className="font-serif text-2xl font-semibold">Your payments</h2>
      <div className="overflow-hidden rounded-2xl border bg-card">
        <ul className="divide-y">
          {payments.map((p) => (
            <li
              key={p.paymentId}
              className="flex flex-wrap items-center gap-x-4 gap-y-1 px-5 py-3 text-sm"
            >
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{p.description}</p>
                <p className="text-xs text-muted-foreground">
                  {format(new Date(p.createdAt), "d MMM yyyy, HH:mm")}
                  {p.mpesaReceipt ? ` · ${p.mpesaReceipt}` : ""}
                </p>
              </div>
              <span className="font-mono">
                {money(p.currency, p.amountKes)}
              </span>
              <span
                className={`text-xs font-medium capitalize ${STATUS_STYLE[p.status] ?? ""}`}
              >
                {p.status}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                 */
/* ------------------------------------------------------------------ */

function PricingBody() {
  const plans = useQuery(api.billing.listPlans, {}) as Plan[] | undefined;
  const account = useAccount();
  const [payTarget, setPayTarget] = useState<{
    plan: Plan;
    orgId?: Id<"organizations">;
  } | null>(null);
  const [schoolOrg, setSchoolOrg] = useState<string>("");

  const orgs = (account?.enrollments ?? []).filter((e) =>
    ["school", "district"].includes(e.kind),
  );

  if (plans === undefined)
    return (
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-80" />
        ))}
      </div>
    );

  return (
    <div className="space-y-14">
      {SECTIONS.map((section) => {
        const items = plans.filter(section.match);
        if (items.length === 0) return null;
        const Icon = section.icon;
        return (
          <section key={section.id} className="space-y-5">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-xl bg-secondary">
                <Icon className="size-5 text-chart-1" />
              </span>
              <div>
                <h2 className="font-serif text-2xl font-semibold">
                  {section.title}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {section.description}
                </p>
              </div>
            </div>
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {items.map((plan) =>
                plan.audience === "school" && orgs.length > 0 ? (
                  <SchoolCard
                    key={plan.key}
                    plan={plan}
                    orgs={orgs}
                    schoolOrg={schoolOrg}
                    onOrgChange={setSchoolOrg}
                    onPay={(p) =>
                      setPayTarget({
                        plan: p,
                        orgId: orgs.find((o) => o.orgId === schoolOrg)?.orgId,
                      })
                    }
                  />
                ) : (
                  <PlanCard
                    key={plan.key}
                    plan={plan}
                    onPay={(p) => setPayTarget({ plan: p })}
                  />
                ),
              )}
            </div>
          </section>
        );
      })}

      <Authenticated>
        <PaymentHistory />
      </Authenticated>

      {payTarget && (
        <PayDialog
          plan={payTarget.plan}
          orgId={payTarget.orgId}
          open={payTarget !== null}
          onOpenChange={(v) => !v && setPayTarget(null)}
        />
      )}
    </div>
  );
}

function SchoolCard({
  plan,
  orgs,
  schoolOrg,
  onOrgChange,
  onPay,
}: {
  plan: Plan;
  orgs: { orgId: Id<"organizations">; name: string; studentCount: number }[];
  schoolOrg: string;
  onOrgChange: (v: string) => void;
  onPay: (p: Plan) => void;
}) {
  const selected = orgs.find((o) => o.orgId === schoolOrg);
  return (
    <article className="flex flex-col rounded-2xl border bg-card p-6">
      <h3 className="font-serif text-xl font-semibold">{plan.name}</h3>
      <p className="pt-0.5 text-xs text-muted-foreground">{plan.curriculum}</p>
      <p className="pt-3 text-sm text-muted-foreground">{plan.tagline}</p>
      <p className="pt-4">
        <span className="font-serif text-4xl font-semibold">
          {money(plan.currency, plan.priceKes)}
        </span>
        <span className="text-sm text-muted-foreground"> per learner</span>
        <span className="text-sm text-muted-foreground">
          {CYCLE_LABEL[plan.billingCycle]}
        </span>
      </p>
      <ul className="flex-1 space-y-2 pt-5 text-sm">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-2">
            <Check className="mt-0.5 size-4 shrink-0 text-chart-3" />
            {f}
          </li>
        ))}
      </ul>
      <div className="mt-6 space-y-3">
        <Select value={schoolOrg} onValueChange={onOrgChange}>
          <SelectTrigger className="w-full cursor-pointer">
            <SelectValue placeholder="Choose your school" />
          </SelectTrigger>
          <SelectContent>
            {orgs.map((o) => (
              <SelectItem key={o.orgId} value={o.orgId}>
                {o.name} ({o.studentCount} learners)
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button
          className="w-full cursor-pointer"
          disabled={!selected}
          onClick={() => onPay(plan)}
        >
          <Smartphone className="size-4" /> Pay school bundle
        </Button>
        {selected && (
          <p className="text-center text-xs text-muted-foreground">
            ≈ {money(plan.currency, plan.priceKes * selected.studentCount)} for{" "}
            {selected.studentCount} learners — admins can set custom rates.
          </p>
        )}
      </div>
    </article>
  );
}

export default function PricingPage() {
  useSeo({ title: "Pricing", description: "Akademik Study plans for Kenyan curricula — pay securely with M-Pesa." });
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <p className="flex items-center gap-1.5 font-mono text-xs text-chart-1">
        <Wallet className="size-3.5" /> Pricing
      </p>
      <h1 className="pt-2 font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
        Simple plans for Kenyan classrooms
      </h1>
      <p className="max-w-2xl pb-10 pt-3 text-muted-foreground">
        Choose a curriculum section below. Pay instantly with M-Pesa — no card
        needed. Schools get per-learner rates with custom pricing on request.
      </p>
      <Unauthenticated>
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border bg-card p-5">
          <div>
            <p className="font-medium">Pay with M-Pesa</p>
            <p className="text-sm text-muted-foreground">
              Sign in to purchase a plan or pay for your school.
            </p>
          </div>
          <SignInButton size="sm" />
        </div>
      </Unauthenticated>
      <PricingBody />
      <p className="pt-14 text-center text-sm text-muted-foreground">
        Questions about school pricing?{" "}
        <Link to="/partners" className="text-chart-1 underline-offset-4 hover:underline">
          Talk to us
        </Link>{" "}
        <ArrowRight className="inline size-3.5" />
      </p>
    </div>
  );
}
