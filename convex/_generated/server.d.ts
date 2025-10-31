/* eslint-disable */
/**
 * Generated utilities for implementing server-side Convex query and mutation functions.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import {
  mutation as baseMutation,
  query as baseQuery,
  action as baseAction,
  internalMutation as baseInternalMutation,
  internalQuery as baseInternalQuery,
  internalAction as baseInternalAction,
  httpAction as baseHttpAction,
} from "convex/server";
import { DataModel } from "./dataModel";

/**
 * Wrap a query function in this to make it a Convex query.
 */
export const query = baseQuery.withTypes<DataModel>();

/**
 * Wrap a mutation function in this to make it a Convex mutation.
 */
export const mutation = baseMutation.withTypes<DataModel>();

/**
 * Wrap an action function in this to make it a Convex action.
 */
export const action = baseAction.withTypes<DataModel>();

/**
 * Wrap a query function in this to make it a Convex internal query.
 */
export const internalQuery = baseInternalQuery.withTypes<DataModel>();

/**
 * Wrap a mutation function in this to make it a Convex internal mutation.
 */
export const internalMutation = baseInternalMutation.withTypes<DataModel>();

/**
 * Wrap an action function in this to make it a Convex internal action.
 */
export const internalAction = baseInternalAction.withTypes<DataModel>();

/**
 * Wrap an HTTP action function in this to make it a Convex HTTP action.
 */
export const httpAction = baseHttpAction;

export * from "convex/server";
