/* eslint-disable */
/**
 * Generated data model types.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type { DataModelFromSchemaDefinition } from "convex/server";
import type schema from "../schema";

/**
 * The names of all of your Convex tables.
 */
export type TableNames = "users" | "groups" | "expenses" | "settlements" | "budgets" | "aiInsights" | "chatHistory";

/**
 * The type of a document stored in Convex.
 */
export type Doc<TableName extends TableNames> = any;

/**
 * An identifier for a document in Convex.
 */
export type Id<TableName extends TableNames> = string & { __tableName: TableName };

/**
 * The entire data model for your Convex app.
 */
export type DataModel = DataModelFromSchemaDefinition<typeof schema>;
