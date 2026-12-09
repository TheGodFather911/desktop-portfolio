import officeBundle from "./office-bundle.generated.mjs";
import { portfolio } from "./portfolio.mjs";
import handler from "vinext/server/fetch-handler";
import { runWithConnectorBinding } from "../lib/connector-context";
import type { ConnectorBinding } from "../lib/connector-contract.mjs";

const worker = {
  fetch(request: Request, env: Cloudflare.Env, ctx: ExecutionContext<{ CONNECTORS?: ConnectorBinding }>) {
    if (new URL(request.url).pathname === "/office-viewer.js") {
      const allowed = request.method === "GET" || request.method === "HEAD";
      return new Response(request.method === "GET" ? officeBundle : null, {
        status: allowed ? 200 : 405,
        headers: {"content-type":"text/javascript; charset=utf-8","x-content-type-options":"nosniff","cache-control":"private, max-age=3600",allow:"GET, HEAD"},
      });
    }
    const result = portfolio(request, env, { previewEnabled: import.meta.env.DEV });
    if (result) return result;
    let binding = ctx.props?.CONNECTORS;
    // Local preview emulates the same request-scoped capability. This branch and
    // the auxiliary service binding are absent from production builds.
    if (import.meta.env.DEV && !binding && env.CONNECTORS) {
      const preview = env.CONNECTORS;
      const expiresAt = Date.now() + 60_000;
      binding = {
        async getContext() {
          if (Date.now() >= expiresAt) return { status: "request_context_expired" };
          return preview.getContext?.() ?? { status: "binding_unavailable" };
        },
        async invoke(connectorId, actionName, args) {
          if (Date.now() >= expiresAt) {
            return { status: "request_context_expired", message: "This request has expired. Please try again." };
          }
          return preview.invoke(connectorId, actionName, args);
        },
      };
    }
    return runWithConnectorBinding(binding, () => handler.fetch(request, env, ctx));
  },
};

export default worker;
