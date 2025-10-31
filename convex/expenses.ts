import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const createExpense = mutation({
  args: {
    description: v.string(),
    amount: v.number(),
    groupId: v.optional(v.id("groups")),
    splitType: v.union(
      v.literal("equal"),
      v.literal("percentage"),
      v.literal("exact")
    ),
    splits: v.array(
      v.object({
        userId: v.id("users"),
        amount: v.number(),
      })
    ),
    category: v.optional(v.string()),
    receiptUrl: v.optional(v.string()),
    aiExtracted: v.optional(v.boolean()),
  },
  handler: async (ctx: any, args: any) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Not authenticated");

    const user = await ctx.db
      .query("users")
      .withIndex("by_clerk_id", (q: any) => q.eq("clerkId", identity.subject))
      .first();

    if (!user) throw new Error("User not found");

    return await ctx.db.insert("expenses", {
      description: args.description,
      amount: args.amount,
      groupId: args.groupId,
      paidBy: user._id,
      splitType: args.splitType,
      splits: args.splits,
      category: args.category,
      date: Date.now(),
      receiptUrl: args.receiptUrl,
      aiExtracted: args.aiExtracted,
    });
  },
});

export const getExpensesByGroup = query({
  args: { groupId: v.id("groups") },
  handler: async (ctx: any, args: any) => {
    const expenses = await ctx.db
      .query("expenses")
      .withIndex("by_group", (q: any) => q.eq("groupId", args.groupId))
      .order("desc")
      .collect();

    return await Promise.all(
      expenses.map(async (expense: any) => {
        const paidBy = await ctx.db.get(expense.paidBy);
        return { ...expense, paidBy };
      })
    );
  },
});

export const getMyExpenses = query({
  handler: async (ctx: any) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return [];

    const user = await ctx.db
      .query("users")
      .withIndex("by_clerk_id", (q: any) => q.eq("clerkId", identity.subject))
      .first();

    if (!user) return [];

    const expenses = await ctx.db
      .query("expenses")
      .withIndex("by_paid_by", (q: any) => q.eq("paidBy", user._id))
      .order("desc")
      .collect();

    return expenses;
  },
});

export const calculateBalances = query({
  args: { groupId: v.optional(v.id("groups")) },
  handler: async (ctx: any, args: any) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return {};

    const user = await ctx.db
      .query("users")
      .withIndex("by_clerk_id", (q: any) => q.eq("clerkId", identity.subject))
      .first();

    if (!user) return {};

    let expenses;
    if (args.groupId) {
      expenses = await ctx.db
        .query("expenses")
        .withIndex("by_group", (q: any) => q.eq("groupId", args.groupId))
        .collect();
    } else {
      expenses = await ctx.db.query("expenses").collect();
    }

    const balances: Record<string, number> = {};

    for (const expense of expenses as any[]) {
      // Person who paid gets credited
      if (!balances[expense.paidBy]) {
        balances[expense.paidBy] = 0;
      }
      balances[expense.paidBy] += expense.amount;

      // People in split get debited
      for (const split of expense.splits as any[]) {
        if (!balances[split.userId]) {
          balances[split.userId] = 0;
        }
        balances[split.userId] -= split.amount;
      }
    }

    return balances;
  },
});
