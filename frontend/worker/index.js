// Thin Worker in front of the static assets: forces HTTPS, then serves dist/.
// Needed because HSTS preload (and most security scanners) require
// http:// to redirect to https:// — static assets alone can't do that.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.protocol === "http:") {
      url.protocol = "https:";
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
