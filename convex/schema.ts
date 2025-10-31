import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    clerkId: v.string(),
    email: v.string(),
    name: v.optional(v.string()),
    imageUrl: v.optional(v.string()),
    preferredLanguage: v.optional(v.string()),
  }).index("by_clerk_id", ["clerkId"]),

  groups: defineTable({
    name: v.string(),
    description: v.optional(v.string()),
    createdBy: v.id("users"),
    memberIds: v.array(v.id("users")),
    currency: v.optional(v.string()),
    isActive: v.boolean(),
  }).index("by_created_by", ["createdBy"]),

  expenses: defineTable({
    description: v.string(),
    amount: v.number(),
    groupId: v.optional(v.id("groups")),
    paidBy: v.id("users"),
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
    date: v.number(),
    receiptUrl: v.optional(v.string()),
    aiExtracted: v.optional(v.boolean()),
  })
    .index("by_group", ["groupId"])
    .index("by_paid_by", ["paidBy"])
    .index("by_date", ["date"]),

  settlements: defineTable({
    fromUserId: v.id("users"),
    toUserId: v.id("users"),
    amount: v.number(),
    groupId: v.optional(v.id("groups")),
    status: v.union(
      v.literal("pending"),
      v.literal("completed"),
      v.literal("cancelled")
    ),
    settledAt: v.optional(v.number()),
  })
    .index("by_from_user", ["fromUserId"])
    .index("by_to_user", ["toUserId"])
    .index("by_group", ["groupId"]),

  budgets: defineTable({
    userId: v.id("users"),
    groupId: v.optional(v.id("groups")),
    amount: v.number(),
    period: v.union(v.literal("weekly"), v.literal("monthly")),
    category: v.optional(v.string()),
    alertThreshold: v.number(), // percentage
  })
    .index("by_user", ["userId"])
    .index("by_group", ["groupId"]),

  aiInsights: defineTable({
    userId: v.id("users"),
    groupId: v.optional(v.id("groups")),
    type: v.union(
      v.literal("spending_pattern"),
      v.literal("budget_alert"),
      v.literal("saving_tip"),
      v.literal("settlement_optimization"),
      v.literal("monthly_summary")
    ),
    content: v.string(),
    metadata: v.optional(v.any()),
  })
    .index("by_user", ["userId"])
    .index("by_group", ["groupId"]),

  chatHistory: defineTable({
    userId: v.id("users"),
    message: v.string(),
    response: v.string(),
    timestamp: v.number(),
  }).index("by_user", ["userId"]),
});
