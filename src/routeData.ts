// Starlight route middleware: a work-in-progress page whose body is hidden (status: wip,
// wip.content: hide) gets no table of contents, so it never lists headings that aren't on the page.
import { defineRouteMiddleware } from "@astrojs/starlight/route-data";
import { wipState } from "./lib/site";

export const onRequest = defineRouteMiddleware((context) => {
  const route = context.locals.starlightRoute;
  if (!wipState(route.entry.data).showBody) {
    route.toc = undefined;
    route.headings = [];
  }
});
