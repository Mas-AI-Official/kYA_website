import { GET, POST } from "../src/app/api/waitlist/route";

/**
 * Cloudflare entry point. The page itself is a static export that Cloudflare
 * serves straight from ./out; this Worker only answers the waitlist form.
 */
type Env = { ASSETS: { fetch(request: Request): Promise<Response> } };

const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (new URL(request.url).pathname !== "/api/waitlist") {
      return env.ASSETS.fetch(request);
    }
    const response =
      request.method === "POST" ? await POST(request) : await GET();
    response.headers.set("Cache-Control", "no-store");
    return response;
  },
};

export default worker;
