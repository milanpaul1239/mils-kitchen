export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname.startsWith("/api/")) {
      return Response.json({
        message: "Mil's Kitchen API is connected"
      });
    }

    return env.ASSETS.fetch(request);
  }
};
