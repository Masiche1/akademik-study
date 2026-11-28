import { mutation, query } from "./_generated/server";
import { currentUser, requireUser } from "./lib/auth.ts";

export const updateCurrentUser = mutation({
  args: {},
  handler: async (ctx) => {
    const user = await requireUser(ctx);
    return user._id;
  },
});

export const getCurrentUser = query({
  args: {},
  handler: async (ctx) => {
    return await currentUser(ctx);
  },
});
