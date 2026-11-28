import { useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { format, formatDistanceToNow, parseISO } from "date-fns";
import { Inbox, MailOpen } from "lucide-react";
import { api } from "@/convex/_generated/api.js";
import type { Id } from "@/convex/_generated/dataModel.d.ts";
import { Badge } from "@/components/ui/badge.tsx";
import { Button } from "@/components/ui/button.tsx";
import { Skeleton } from "@/components/ui/skeleton.tsx";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select.tsx";
import { cn } from "@/lib/utils.ts";
import { errorMessage } from "@/lib/errors.ts";
import { toast } from "sonner";

const TOPIC_LABEL: Record<string, string> = {
  general: "General",
  billing: "Billing",
  schools: "Schools",
  content: "Content",
};

export default function MessagesTab() {
  const [unreadOnly, setUnreadOnly] = useState(false);
  const messages = useQuery(api.admin.contact.list, { unreadOnly });
  const markRead = useMutation(api.admin.contact.markRead);

  const toggle = async (id: Id<"contactMessages">, read: boolean) => {
    try {
      await markRead({ messageId: id, read });
    } catch (e) {
      toast.error(errorMessage(e));
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          Messages sent through the public contact form.
        </p>
        <Select
          value={unreadOnly ? "unread" : "all"}
          onValueChange={(v) => setUnreadOnly(v === "unread")}
        >
          <SelectTrigger className="w-40" aria-label="Filter messages">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All messages</SelectItem>
            <SelectItem value="unread">Unread only</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {messages === undefined ? (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-24 w-full" />
          ))}
        </div>
      ) : messages.length === 0 ? (
        <div className="rounded-2xl border bg-card p-10 text-center">
          <Inbox className="mx-auto size-8 text-muted-foreground" />
          <p className="pt-3 text-sm text-muted-foreground">
            {unreadOnly ? "No unread messages." : "No messages yet."}
          </p>
        </div>
      ) : (
        <ul className="space-y-3">
          {messages.map((m) => (
            <li
              key={m.messageId}
              className={cn(
                "rounded-2xl border bg-card p-5",
                !m.read && "border-chart-1/50",
              )}
            >
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <p className="font-medium">{m.name}</p>
                <Badge variant="secondary">
                  {TOPIC_LABEL[m.topic] ?? m.topic}
                </Badge>
                {!m.read && <Badge>New</Badge>}
                <span
                  className="ml-auto text-xs text-muted-foreground"
                  title={format(parseISO(m.createdAt), "d MMM yyyy, HH:mm")}
                >
                  {formatDistanceToNow(parseISO(m.createdAt), {
                    addSuffix: true,
                  })}
                </span>
              </div>
              <a
                href={`mailto:${m.email}`}
                className="text-sm text-chart-1 underline-offset-4 hover:underline"
              >
                {m.email}
              </a>
              <p className="whitespace-pre-wrap pt-2 text-sm">{m.message}</p>
              <div className="flex gap-2 pt-3">
                <Button size="sm" variant="secondary" asChild>
                  <a href={`mailto:${m.email}?subject=Re: ${TOPIC_LABEL[m.topic] ?? "Your"} enquiry`}>
                    Reply by email
                  </a>
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="cursor-pointer"
                  onClick={() => void toggle(m.messageId, !m.read)}
                >
                  <MailOpen className="size-4" />
                  {m.read ? "Mark unread" : "Mark read"}
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
