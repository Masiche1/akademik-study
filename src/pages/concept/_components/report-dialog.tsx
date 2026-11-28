import { useState } from "react";
import { useMutation } from "convex/react";
import { ConvexError } from "convex/values";
import { toast } from "sonner";
import { api } from "@/convex/_generated/api.js";
import type { Id } from "@/convex/_generated/dataModel.d.ts";
import { Button } from "@/components/ui/button.tsx";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog.tsx";
import { Label } from "@/components/ui/label.tsx";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group.tsx";
import { Textarea } from "@/components/ui/textarea.tsx";
import { Spinner } from "@/components/ui/spinner.tsx";

const REASONS = [
  { value: "wrong_answer", label: "The answer or markscheme is wrong" },
  { value: "unclear", label: "The question is unclear" },
  { value: "typo", label: "Typo or formatting problem" },
  { value: "off_curriculum", label: "Not in my grade's curriculum" },
  { value: "other", label: "Something else" },
] as const;

type Reason = (typeof REASONS)[number]["value"];

type Props = {
  questionId: Id<"questions">;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export default function ReportDialog({ questionId, open, onOpenChange }: Props) {
  const report = useMutation(api.questions.report);
  const [reason, setReason] = useState<Reason>("wrong_answer");
  const [details, setDetails] = useState("");
  const [pending, setPending] = useState(false);

  const submit = async () => {
    setPending(true);
    try {
      await report({ questionId, reason, details });
      toast.success("Thanks. Our content team will review this question.");
      setDetails("");
      onOpenChange(false);
    } catch (error) {
      const message =
        error instanceof ConvexError
          ? (error.data as { message: string }).message
          : "Could not send your report";
      toast.error(message);
    } finally {
      setPending(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Report this question</DialogTitle>
          <DialogDescription>Help us keep every question accurate.</DialogDescription>
        </DialogHeader>
        <RadioGroup value={reason} onValueChange={(v) => setReason(v as Reason)} className="gap-3">
          {REASONS.map((r) => (
            <Label key={r.value} className="flex cursor-pointer items-center gap-3 font-normal">
              <RadioGroupItem value={r.value} />
              {r.label}
            </Label>
          ))}
        </RadioGroup>
        <Textarea
          value={details}
          maxLength={1000}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="Tell us what is wrong, e.g. step 2 should give 15, not 12"
        />
        <DialogFooter>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={submit} disabled={pending}>
            {pending && <Spinner />} Send report
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
