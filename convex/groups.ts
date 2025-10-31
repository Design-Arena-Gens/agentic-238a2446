import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const createGroup = mutation({
  args: {
    name: v.string(),
    description: v.optional(v.string()),
    memberIds: v.array(v.id("users")),
    currency: v.optional(v.string()),
  },
  handler: async (ctx: any, args: any) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Not authenticated");

    const user = await ctx.db
      .query("users")
      .withIndex("by_clerk_id", (q: any) => q.eq("clerkId", identity.subject))
      .first();

    if (!user) throw new Error("User not found");

    return await ctx.db.insert("groups", {
      name: args.name,
      description: args.description,
      createdBy: user._id,
      memberIds: [user._id, ...args.memberIds],
      currency: args.currency || "USD",
      isActive: true,
    });
  },
});

export const getMyGroups = query({
  handler: async (ctx: any) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return [];

    const user = await ctx.db
      .query("users")
      .withIndex("by_clerk_id", (q: any) => q.eq("clerkId", identity.subject))
      .first();

    if (!user) return [];

    const allGroups = await ctx.db.query("groups").collect();
    return allGroups.filter((group: any) => group.memberIds.includes(user._id));
  },
});

export const getGroupById = query({
  args: { groupId: v.id("groups") },
  handler: async (ctx: any, args: any) => {
    const group = await ctx.db.get(args.groupId);
    if (!group) return null;

    const creator = await ctx.db.get(group.createdBy);
    const members = await Promise.all(
      group.memberIds.map((id: any) => ctx.db.get(id))
    );

    return {
      ...group,
      creator,
      members: members.filter((m: any) => m !== null),
    };
  },
});

export const addMemberToGroup = mutation({
  args: {
    groupId: v.id("groups"),
    userId: v.id("users"),
  },
  handler: async (ctx: any, args: any) => {
    const group = await ctx.db.get(args.groupId);
    if (!group) throw new Error("Group not found");

    if (group.memberIds.includes(args.userId)) {
      throw new Error("User already in group");
    }

    await ctx.db.patch(args.groupId, {
      memberIds: [...group.memberIds, args.userId],
    });
  },
});
