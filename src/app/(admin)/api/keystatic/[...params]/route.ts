import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../../../keystatic.config";

type Handlers = ReturnType<typeof makeRouteHandler>;

let handlers: Handlers | undefined;

// The handlers are created on the first request, not when the module loads. In GitHub mode Keystatic
// throws if KEYSTATIC_GITHUB_CLIENT_ID, KEYSTATIC_GITHUB_CLIENT_SECRET and KEYSTATIC_SECRET are missing,
// and that would fail `next build` before the GitHub App is created.
function getHandlers(): Handlers {
  handlers ??= makeRouteHandler({ config });
  return handlers;
}

export const GET: Handlers["GET"] = (request) => getHandlers().GET(request);
export const POST: Handlers["POST"] = (request) => getHandlers().POST(request);
