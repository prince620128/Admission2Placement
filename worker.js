// The Worker's entry point. Sends http:// visitors to https:// before anything else runs,
// because the forms carry phone numbers and the staff password.
import site from "./.open-next/worker.js";

const LOCAL = ["localhost", "127.0.0.1", "[::1]"];

export default {
  fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.protocol === "http:" && !LOCAL.includes(url.hostname)) {
      url.protocol = "https:";
      return Response.redirect(url.href, 308);
    }
    return site.fetch(request, env, ctx);
  },
};
