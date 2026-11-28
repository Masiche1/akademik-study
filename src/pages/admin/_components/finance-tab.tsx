import { useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { format, parseISO } from "date-fns";
import {
  Banknote,
  CircleCheck,
  CircleX,
  Download,
  Landmark,
  Pencil,
  Plus,
  Receipt,
  TrendingUp,
  Undo2,
} from "lucide-react";
import { toast } from "sonner";
import { api } from "@/convex/_generated/api.js";
import type { Id } from "@/convex/_generated/dataModel.d.ts";
import { Badge } from "@/components/ui/badge.tsx";
import { Button } from "@/components/ui/button.tsx";
import { Input } from "@/components/ui/input.tsx";
import { Label } from "@/components/ui/label.tsx";
import { Skeleton } from "@/components/ui/skeleton.tsx";
import { Switch } from "@/components/ui/switch.tsx";
import { Textarea } from "@/components/ui/textarea.tsx";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select.tsx";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog.tsx";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table.tsx";
import { cn } from "@/lib/utils.ts";
import { downloadCsv } from "@/lib/download.ts";
import { errorMessage } from "@/lib/errors.ts";
import ConfirmButton from "./confirm-button.tsx";

const kes = (n: number) => `KES ${n.toLocaleString()}`;
const money = (currency: string | null | undefined, n: number) =>
  (currency ?? "KES") === "KES"
    ? kes(n)
    : `${n.toLocaleString("en-US", {
        minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
        maximumFractionDigits: 2,
      })}`;

const STATUS_STYLE: Record<string, string> = {
  success: "text-chart-3",
  pending: "text-chart-2",
  failed: "text-destructive",
  reversed: "text-muted-foreground",
};

type PaymentStatus = "pending" | "success" | "failed" | "reversed";
const PAY_FILTERS: { value: PaymentStatus | "all"; label: string }[] = [
  { value: "all", label: "All payments" },
  { value: "pending", label: "Pending" },
  { value: "success", label: "Successful" },
  { value: "failed", label: "Failed" },
  { value: "reversed", label: "Reversed" },
];

/* ------------------------------------------------------------------ */
/* Summary + revenue chart                                              */
/* ------------------------------------------------------------------ */

function Summary() {
  const data = useQuery(api.admin.billing.financialSummary, { sinceDays: 90 });
  if (data === undefined)
    return (
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-28" />
        ))}
      </div>
    );
  const t = data.totals;
  const cards = [
    {
      label: "Collected (90d)",
      value: kes(t.collectedKes),
      icon: Banknote,
      hint: `${t.success} successful payments`,
    },
    {
      label: "Expected (90d)",
      value: kes(t.expectedKes),
      icon: Receipt,
      hint: `${t.payments} payment requests`,
    },
    {
      label: "Outstanding",
      value: kes(t.outstandingKes),
      icon: Landmark,
      hint: `${t.pending} still pending`,
    },
    {
      label: "Collection rate",
      value: `${t.collectionRate}%`,
      icon: TrendingUp,
      hint: `${kes(t.failedKes)} failed`,
    },
  ];
  const max = Math.max(1, ...data.revenueByMonth.map((m) => m.collectedKes));
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {cards.map((c) => (
          <div key={c.label} className="rounded-2xl border bg-card p-4">
            <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <c.icon className="size-3.5" /> {c.label}
            </p>
            <p className="pt-1 font-serif text-2xl font-semibold">{c.value}</p>
            <p className="pt-0.5 text-xs text-muted-foreground">{c.hint}</p>
          </div>
        ))}
      </div>

      <section className="rounded-2xl border bg-card p-5">
        <h3 className="pb-4 font-serif text-lg font-semibold">
          Revenue by month
        </h3>
        {data.revenueByMonth.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No successful payments yet.
          </p>
        ) : (
          <div className="flex h-44 items-end gap-3">
            {data.revenueByMonth.map((m) => (
              <div
                key={m.month}
                className="flex flex-1 flex-col items-center gap-1"
              >
                <span className="font-mono text-[10px] text-muted-foreground">
                  {kes(m.collectedKes)}
                </span>
                <div
                  className="w-full rounded-t-md bg-chart-1/80"
                  style={{ height: `${(m.collectedKes / max) * 120}px` }}
                />
                <span className="font-mono text-[10px] text-muted-foreground">
                  {m.month}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="rounded-2xl border bg-card p-5">
        <h3 className="pb-3 font-serif text-lg font-semibold">
          Revenue by type
        </h3>
        {Object.keys(data.byKind).length === 0 ? (
          <p className="text-sm text-muted-foreground">No revenue yet.</p>
        ) : (
          <ul className="space-y-2 text-sm">
            {Object.entries(data.byKind).map(([kind, v]) => (
              <li key={kind} className="flex justify-between">
                <span className="capitalize">{kind.replace("-", " ")}</span>
                <span className="font-mono text-muted-foreground">
                  {kes(v.collectedKes)} · {v.count} payments
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Payments ledger                                                      */
/* ------------------------------------------------------------------ */

function PaymentsLedger() {
  const [status, setStatus] = useState<PaymentStatus | "all">("all");
  const payments = useQuery(api.admin.billing.listPayments, {
    status: status === "all" ? undefined : status,
    limit: 200,
  });
  const mark = useMutation(api.admin.billing.markPayment);

  const exportCsv = () => {
    if (!payments) return;
    downloadCsv("akademik-payments.csv", [
      [
        "Date",
        "Description",
        "Payer",
        "Organisation",
        "Phone",
        "Amount (KES)",
        "Status",
        "M-Pesa receipt",
      ],
      ...payments.map((p) => [
        p.createdAt,
        p.description,
        p.payer,
        p.orgName,
        p.phone,
        p.amountKes,
        p.status,
        p.mpesaReceipt ?? "",
      ]),
    ]);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Select
          value={status}
          onValueChange={(v) =>
            setStatus(PAY_FILTERS.find((f) => f.value === v)?.value ?? "all")
          }
        >
          <SelectTrigger className="w-44" aria-label="Filter by status">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {PAY_FILTERS.map((f) => (
              <SelectItem key={f.value} value={f.value}>
                {f.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button
          size="sm"
          variant="secondary"
          onClick={exportCsv}
          disabled={!payments}
        >
          <Download className="size-4" /> Export CSV
        </Button>
      </div>

      <div className="overflow-x-auto rounded-2xl border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Payer</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Receipt</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {payments === undefined ? (
              <TableRow>
                <TableCell colSpan={7}>
                  <Skeleton className="h-24 w-full" />
                </TableCell>
              </TableRow>
            ) : payments.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="py-10 text-center text-sm text-muted-foreground"
                >
                  No payments match this filter.
                </TableCell>
              </TableRow>
            ) : (
              payments.map((p) => (
                <TableRow key={p.paymentId}>
                  <TableCell className="whitespace-nowrap text-xs text-muted-foreground">
                    {format(parseISO(p.createdAt), "d MMM yy, HH:mm")}
                  </TableCell>
                  <TableCell>
                    <p className="max-w-56 truncate font-medium">
                      {p.description}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {p.kind === "school-bulk" ? "School bulk" : "Plan"}
                      {p.seats ? ` · ${p.seats} seats` : ""}
                      {p.orgName ? ` · ${p.orgName}` : ""}
                    </p>
                  </TableCell>
                  <TableCell className="text-xs">
                    {p.payer || "—"}
                    <span className="block text-muted-foreground">
                      {p.phone}
                    </span>
                  </TableCell>
                  <TableCell className="text-right font-mono text-sm">
                    {money(p.currency, p.amountKes)}
                  </TableCell>
                  <TableCell>
                    <span
                      className={cn(
                        "text-xs font-medium capitalize",
                        STATUS_STYLE[p.status],
                      )}
                    >
                      {p.status}
                    </span>
                    {p.resultDesc && (
                      <p className="max-w-40 truncate text-[11px] text-muted-foreground">
                        {p.resultDesc}
                      </p>
                    )}
                  </TableCell>
                  <TableCell className="font-mono text-xs">
                    {p.mpesaReceipt ?? "—"}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      {p.status !== "success" && (
                        <ConfirmButton
                          label={<CircleCheck className="size-4" />}
                          title="Mark as paid?"
                          description={`Record ${money(p.currency, p.amountKes)} for "${p.description}" as received. Use this only after confirming the money arrived.`}
                          confirmLabel="Mark paid"
                          success="Payment marked as successful"
                          onConfirm={() =>
                            mark({ paymentId: p.paymentId, status: "success" })
                          }
                        />
                      )}
                      {p.status === "pending" && (
                        <ConfirmButton
                          label={<CircleX className="size-4" />}
                          title="Mark as failed?"
                          description="Close this pending payment as failed."
                          confirmLabel="Mark failed"
                          success="Payment marked as failed"
                          onConfirm={() =>
                            mark({ paymentId: p.paymentId, status: "failed" })
                          }
                        />
                      )}
                      {p.status === "success" && (
                        <ConfirmButton
                          label={<Undo2 className="size-4" />}
                          title="Reverse payment?"
                          description="Mark this payment as reversed/refunded."
                          confirmLabel="Reverse"
                          success="Payment reversed"
                          destructive
                          onConfirm={() =>
                            mark({ paymentId: p.paymentId, status: "reversed" })
                          }
                        />
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Plan editor                                                          */
/* ------------------------------------------------------------------ */

type DbPlan = {
  planId: Id<"plans">;
  key: string;
  name: string;
  audience: "learner" | "parent" | "school";
  curriculum: string;
  currency?: string | null;
  platform?: "kenya" | "international" | "schools" | null;
  priceKes: number;
  billingCycle: "monthly" | "per-term" | "annual";
  tagline: string;
  features: string[];
  seats?: number;
  levels: string[];
  highlighted: boolean;
  active: boolean;
  sortOrder: number;
};

const EMPTY_PLAN: DbPlan = {
  planId: "" as Id<"plans">,
  key: "",
  name: "",
  audience: "learner",
  curriculum: "",
  currency: "KES",
  platform: "kenya",
  priceKes: 0,
  billingCycle: "per-term",
  tagline: "",
  features: [],
  levels: [],
  highlighted: false,
  active: true,
  sortOrder: 99,
};

function PlanDialog({
  plan,
  open,
  onOpenChange,
}: {
  plan: DbPlan | null;
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const save = useMutation(api.billing.adminSavePlan);
  const [form, setForm] = useState<DbPlan>(plan ?? EMPTY_PLAN);
  const [features, setFeatures] = useState("");
  const [levels, setLevels] = useState("");
  const [busy, setBusy] = useState(false);

  // Re-seed the form each time the dialog opens for a (possibly new) plan.
  const [prevOpen, setPrevOpen] = useState(false);
  if (open !== prevOpen) {
    setPrevOpen(open);
    if (open) {
      const p = plan ?? EMPTY_PLAN;
      setForm(p);
      setFeatures(p.features.join("\n"));
      setLevels(p.levels.join(", "));
    }
  }

  const set = <K extends keyof DbPlan>(k: K, v: DbPlan[K]) =>
    setForm((f) => ({ ...f, [k]: v }));

  const submit = async () => {
    setBusy(true);
    try {
      await save({
        planId: plan ? plan.planId : undefined,
        key: form.key.trim(),
        name: form.name.trim(),
        audience: form.audience,
        curriculum: form.curriculum.trim(),
        currency: form.currency || "KES",
        platform: form.platform ?? undefined,
        priceKes: Number(form.priceKes) || 0,
        billingCycle: form.billingCycle,
        tagline: form.tagline.trim(),
        features: features
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
        seats: form.seats,
        levels: levels
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        highlighted: form.highlighted,
        active: form.active,
        sortOrder: form.sortOrder,
      });
      toast.success(plan ? "Plan updated" : "Plan created");
      onOpenChange(false);
    } catch (e) {
      toast.error(errorMessage(e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{plan ? "Edit plan" : "New plan"}</DialogTitle>
          <DialogDescription>
            Plans appear on the public pricing page. Leave a DB plan inactive to
            hide it without deleting.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label>Key</Label>
            <Input
              value={form.key}
              onChange={(e) => set("key", e.target.value)}
              placeholder="cbc-junior"
            />
          </div>
          <div className="space-y-1.5">
            <Label>Name</Label>
            <Input
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              placeholder="CBC Junior Secondary"
            />
          </div>
          <div className="space-y-1.5">
            <Label>Audience</Label>
            <Select
              value={form.audience}
              onValueChange={(v) =>
                set("audience", v as DbPlan["audience"])
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="learner">Learner</SelectItem>
                <SelectItem value="parent">Parent</SelectItem>
                <SelectItem value="school">School</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label>Curriculum label</Label>
            <Input
              value={form.curriculum}
              onChange={(e) => set("curriculum", e.target.value)}
              placeholder="CBC · Grades 7–9"
            />
          </div>
          <div className="space-y-1.5">
            <Label>Platform</Label>
            <Select
              value={form.platform ?? "kenya"}
              onValueChange={(v) =>
                set("platform", v as DbPlan["platform"])
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="kenya">Kenyan platform</SelectItem>
                <SelectItem value="international">
                  International platform
                </SelectItem>
                <SelectItem value="schools">Schools</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label>Currency</Label>
            <Select
              value={form.currency ?? "KES"}
              onValueChange={(v) => set("currency", v)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="KES">KES (M-Pesa)</SelectItem>
                <SelectItem value="USD">USD</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label>Price ({form.currency ?? "KES"})</Label>
            <Input
              type="number"
              min={0}
              value={form.priceKes}
              onChange={(e) => set("priceKes", Number(e.target.value))}
            />
          </div>
          <div className="space-y-1.5">
            <Label>Billing cycle</Label>
            <Select
              value={form.billingCycle}
              onValueChange={(v) =>
                set("billingCycle", v as DbPlan["billingCycle"])
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="monthly">Monthly</SelectItem>
                <SelectItem value="per-term">Per term</SelectItem>
                <SelectItem value="annual">Annual</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label>Seats (school plans)</Label>
            <Input
              type="number"
              min={0}
              value={form.seats ?? ""}
              onChange={(e) =>
                set("seats", e.target.value ? Number(e.target.value) : undefined)
              }
            />
          </div>
          <div className="space-y-1.5">
            <Label>Sort order</Label>
            <Input
              type="number"
              value={form.sortOrder}
              onChange={(e) => set("sortOrder", Number(e.target.value))}
            />
          </div>
          <div className="space-y-1.5 sm:col-span-2">
            <Label>Tagline</Label>
            <Input
              value={form.tagline}
              onChange={(e) => set("tagline", e.target.value)}
            />
          </div>
          <div className="space-y-1.5 sm:col-span-2">
            <Label>Features (one per line)</Label>
            <Textarea
              rows={4}
              value={features}
              onChange={(e) => setFeatures(e.target.value)}
            />
          </div>
          <div className="space-y-1.5 sm:col-span-2">
            <Label>Curriculum levels (comma-separated)</Label>
            <Input
              value={levels}
              onChange={(e) => setLevels(e.target.value)}
              placeholder="lower-primary, upper-primary, junior-secondary, senior-secondary, kcse"
            />
          </div>
          <label className="flex items-center gap-2 text-sm">
            <Switch
              checked={form.highlighted}
              onCheckedChange={(v) => set("highlighted", v)}
            />
            Highlighted
          </label>
          <label className="flex items-center gap-2 text-sm">
            <Switch
              checked={form.active}
              onCheckedChange={(v) => set("active", v)}
            />
            Active (visible on pricing page)
          </label>
        </div>
        <DialogFooter>
          <Button
            variant="secondary"
            onClick={() => onOpenChange(false)}
            className="cursor-pointer"
          >
            Cancel
          </Button>
          <Button
            onClick={submit}
            disabled={
              busy || !form.key.trim() || !form.name.trim() || form.priceKes < 0
            }
            className="cursor-pointer"
          >
            {busy ? "Saving…" : plan ? "Save changes" : "Create plan"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function PlansManager() {
  const plans = useQuery(api.admin.billing.listPlans, {});
  const setActive = useMutation(api.billing.adminSetPlanActive);
  const [editing, setEditing] = useState<DbPlan | "new" | null>(null);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {plans?.length ?? 0} plans in the database. Built-in catalogue plans
          show on the pricing page until overridden here.
        </p>
        <Button
          size="sm"
          onClick={() => setEditing("new")}
          className="cursor-pointer"
        >
          <Plus className="size-4" /> New plan
        </Button>
      </div>
      <div className="overflow-x-auto rounded-2xl border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Plan</TableHead>
              <TableHead>Curriculum</TableHead>
              <TableHead className="text-right">Price</TableHead>
              <TableHead>Cycle</TableHead>
              <TableHead>Audience</TableHead>
              <TableHead>Active</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {plans === undefined ? (
              <TableRow>
                <TableCell colSpan={7}>
                  <Skeleton className="h-20 w-full" />
                </TableCell>
              </TableRow>
            ) : plans.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="py-8 text-center text-sm text-muted-foreground"
                >
                  No custom plans yet — the built-in catalogue is live.
                </TableCell>
              </TableRow>
            ) : (
              plans.map((p) => (
                <TableRow key={p.planId}>
                  <TableCell>
                    <p className="font-medium">{p.name}</p>
                    <p className="font-mono text-xs text-muted-foreground">
                      {p.key}
                    </p>
                  </TableCell>
                  <TableCell className="text-xs">{p.curriculum}</TableCell>
                  <TableCell className="text-right font-mono text-sm">
                    {money(p.currency, p.priceKes)}
                  </TableCell>
                  <TableCell className="text-xs">{p.billingCycle}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{p.audience}</Badge>
                  </TableCell>
                  <TableCell>
                    <Switch
                      checked={p.active}
                      onCheckedChange={(v) =>
                        setActive({ planId: p.planId, active: v })
                      }
                    />
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => setEditing(p)}
                      className="cursor-pointer"
                    >
                      <Pencil className="size-4" /> Edit
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
      {editing && (
        <PlanDialog
          plan={editing === "new" ? null : editing}
          open
          onOpenChange={(v) => !v && setEditing(null)}
        />
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* School bulk pricing                                                  */
/* ------------------------------------------------------------------ */

function OrgPricingEditor() {
  const orgs = useQuery(api.admin.billing.listOrgsForPricing, {});
  const pricing = useQuery(api.admin.billing.listOrgPricing, {});
  const dbPlans = useQuery(api.admin.billing.listPlans, {});
  const upsert = useMutation(api.admin.billing.upsertOrgPricing);
  const remove = useMutation(api.admin.billing.deleteOrgPricing);

  const [orgId, setOrgId] = useState("");
  const [mode, setMode] = useState<"plan" | "custom">("plan");
  const [planId, setPlanId] = useState("");
  const [customPrice, setCustomPrice] = useState("");
  const [seats, setSeats] = useState("");
  const [active, setActive] = useState(true);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);

  const activePlans = (dbPlans ?? []).filter((p) => p.active);

  const submit = async () => {
    if (!orgId) return;
    setBusy(true);
    try {
      await upsert({
        orgId: orgId as Id<"organizations">,
        planId:
          mode === "plan" && planId ? (planId as Id<"plans">) : undefined,
        customPriceKes:
          mode === "custom" && customPrice !== ""
            ? Number(customPrice)
            : undefined,
        seats: seats !== "" ? Number(seats) : undefined,
        active,
        note: note.trim() || undefined,
      });
      toast.success("School pricing saved");
      setNote("");
    } catch (e) {
      toast.error(errorMessage(e));
    } finally {
      setBusy(false);
    }
  };

  const existingForOrg = (pricing ?? []).filter((r) => r.orgId === orgId);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <section className="space-y-4 rounded-2xl border bg-card p-5">
        <h3 className="font-serif text-lg font-semibold">
          Set school pricing
        </h3>
        <div className="space-y-3">
          <div className="space-y-1.5">
            <Label>Organisation</Label>
            <Select value={orgId} onValueChange={setOrgId}>
              <SelectTrigger>
                <SelectValue placeholder="Choose a school or district" />
              </SelectTrigger>
              <SelectContent>
                {(orgs ?? []).map((o) => (
                  <SelectItem key={o.orgId} value={o.orgId}>
                    {o.name} ({o.kind}
                    {o.studentCount ? `, ${o.studentCount} learners` : ""})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {orgId && (
            <>
              <div className="space-y-1.5">
                <Label>Pricing mode</Label>
                <Select
                  value={mode}
                  onValueChange={(v) => setMode(v as "plan" | "custom")}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="plan">
                      Catalogue plan (per learner)
                    </SelectItem>
                    <SelectItem value="custom">
                      Custom price per learner
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {mode === "plan" ? (
                <div className="space-y-1.5">
                  <Label>Plan</Label>
                  <Select value={planId} onValueChange={setPlanId}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose a plan" />
                    </SelectTrigger>
                    <SelectContent>
                      {activePlans.map((p) => (
                        <SelectItem key={p.planId} value={p.planId}>
                          {p.name} — {money(p.currency, p.priceKes)}
                          {p.billingCycle === "per-term" ? "/term" : "/yr"}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              ) : (
                <div className="space-y-1.5">
                  <Label>Custom price per learner (KES)</Label>
                  <Input
                    type="number"
                    min={0}
                    value={customPrice}
                    onChange={(e) => setCustomPrice(e.target.value)}
                    placeholder="e.g. 150"
                  />
                </div>
              )}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label>Seats override</Label>
                  <Input
                    type="number"
                    min={0}
                    value={seats}
                    onChange={(e) => setSeats(e.target.value)}
                    placeholder="Learner count"
                  />
                </div>
                <label className="flex items-end gap-2 pb-2 text-sm">
                  <Switch checked={active} onCheckedChange={setActive} />
                  Active
                </label>
              </div>
              <div className="space-y-1.5">
                <Label>Note (internal)</Label>
                <Input
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="e.g. agreed rate for 2026 Term 1"
                />
              </div>
              <Button
                onClick={submit}
                disabled={
                  busy ||
                  (mode === "plan" ? !planId : customPrice === "")
                }
                className="cursor-pointer"
              >
                {busy ? "Saving…" : "Save pricing"}
              </Button>
            </>
          )}
        </div>
      </section>

      <section className="space-y-3">
        <h3 className="font-serif text-lg font-semibold">
          Current overrides ({pricing?.length ?? 0})
        </h3>
        {(pricing ?? []).length === 0 ? (
          <p className="rounded-2xl border bg-card p-5 text-sm text-muted-foreground">
            No custom pricing yet — schools pay the catalogue per-learner rate
            by default.
          </p>
        ) : (
          <ul className="space-y-2">
            {(pricing ?? []).map((r) => (
              <li
                key={r.pricingId}
                className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-xl border bg-card px-4 py-3 text-sm"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{r.orgName}</p>
                  <p className="text-xs text-muted-foreground">
                    {r.planName
                      ? `Plan: ${r.planName}`
                      : r.customPriceKes !== undefined
                        ? `Custom: ${kes(r.customPriceKes)}/learner`
                        : "Catalogue rate"}
                    {r.seats ? ` · ${r.seats} seats` : ""}
                    {r.note ? ` · ${r.note}` : ""}
                  </p>
                </div>
                <Badge variant={r.active ? "default" : "secondary"}>
                  {r.active ? "Active" : "Inactive"}
                </Badge>
                <ConfirmButton
                  label="Remove"
                  title="Remove this pricing override?"
                  description={`${r.orgName} will revert to the catalogue rate.`}
                  confirmLabel="Remove"
                  success="Override removed"
                  destructive
                  onConfirm={() => remove({ pricingId: r.pricingId })}
                />
              </li>
            ))}
          </ul>
        )}
        {orgId && existingForOrg.length > 0 && (
          <p className="text-xs text-muted-foreground">
            This organisation already has {existingForOrg.length} pricing row
            {existingForOrg.length > 1 ? "s" : ""} — saving updates the first.
          </p>
        )}
      </section>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Tab root                                                             */
/* ------------------------------------------------------------------ */

export default function FinanceTab() {
  const [section, setSection] = useState<
    "overview" | "payments" | "plans" | "school-pricing"
  >("overview");

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {(
          [
            ["overview", "Overview"],
            ["payments", "Payments"],
            ["plans", "Plans"],
            ["school-pricing", "School pricing"],
          ] as const
        ).map(([v, label]) => (
          <Button
            key={v}
            size="sm"
            variant={section === v ? "default" : "secondary"}
            onClick={() => setSection(v)}
            className="cursor-pointer"
          >
            {label}
          </Button>
        ))}
      </div>
      {section === "overview" && <Summary />}
      {section === "payments" && <PaymentsLedger />}
      {section === "plans" && <PlansManager />}
      {section === "school-pricing" && <OrgPricingEditor />}
    </div>
  );
}
