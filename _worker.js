// Cloudflare Pages invokes this handler only for the Digital Asset Links document.
// Leave production unassociated until the Play-delivered app certificate is verified.
const androidTest = {
  relation: ["delegate_permission/common.handle_all_urls"],
  target: {
    namespace: "android_app",
    package_name: "com.boxyaiapp.devqr",
    sha256_cert_fingerprints: ["37:89:05:59:CC:2E:42:FB:5F:55:07:16:C3:40:88:14:18:77:FC:DB:DB:98:70:6D:56:50:2D:F5:B0:2B:E8:C0"],
  },
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== "/.well-known/assetlinks.json") return env.ASSETS.fetch(request);
    const headers = {
      "Content-Type": "application/json; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "no-store",
    };
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response(null, { status: 405, headers: { ...headers, Allow: "GET, HEAD" } });
    }
    const rules = url.hostname === "boxy-ai-legal.pages.dev" ? [androidTest] : [];
    return new Response(request.method === "HEAD" ? null : JSON.stringify(rules), { headers });
  },
};
