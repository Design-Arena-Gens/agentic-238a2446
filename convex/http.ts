import { httpRouter } from "convex/server";
import { httpAction } from "./_generated/server";
import { internal } from "./_generated/api";

const http = httpRouter();

http.route({
  path: "/clerk-webhook",
  method: "POST",
  handler: httpAction(async (ctx: any, request: any) => {
    const body = await request.json();

    if (body.type === "user.created" || body.type === "user.updated") {
      const { id, email_addresses, first_name, last_name, image_url } = body.data;

      await ctx.runMutation(internal.users.syncUser, {
        clerkId: id,
        email: email_addresses[0]?.email_address || "",
        name: `${first_name || ""} ${last_name || ""}`.trim() || undefined,
        imageUrl: image_url,
      });
    }

    return new Response(null, { status: 200 });
  }),
});

export default http;
