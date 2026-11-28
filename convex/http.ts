import { httpRouter } from "convex/server";
import { httpAction } from "./_generated/server";
import { internal } from "./_generated/api";

const http = httpRouter();

/** Safaricom Daraja STK-push callback. Always ACK 200 so Daraja does not retry storms. */
http.route({
  path: "/mpesa/callback",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    try {
      const body = (await request.json()) as {
        Body?: {
          stkCallback?: {
            CheckoutRequestID?: string;
            ResultCode?: number;
            ResultDesc?: string;
            CallbackMetadata?: {
              Item?: { Name: string; Value?: unknown }[];
            };
          };
        };
      };
      const cb = body.Body?.stkCallback;
      if (cb?.CheckoutRequestID) {
        const items = cb.CallbackMetadata?.Item ?? [];
        const receipt = items.find((i) => i.Name === "MpesaReceiptNumber")
          ?.Value as string | undefined;
        await ctx.runMutation(internal.billing.confirmPayment, {
          checkoutRequestId: cb.CheckoutRequestID,
          resultCode: cb.ResultCode ?? -1,
          resultDesc: cb.ResultDesc ?? "Unknown result",
          mpesaReceipt: typeof receipt === "string" ? receipt : undefined,
        });
      }
    } catch {
      // Never leak errors to Daraja; the payment stays pending for reconciliation.
    }
    return new Response("ok", { status: 200 });
  }),
});

export default http;
