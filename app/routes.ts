// app/routes.ts — Route manifest for React Router v7
// Maps URL patterns to route files inside app/routes/

import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  // "/" → app/routes/_index.jsx
  index("routes/_index.jsx"),

  // "/gallery" → app/routes/gallery.jsx
  route("gallery", "routes/gallery.jsx"),

  // "/recipe/:id" → app/routes/recipe.$id.jsx
  route("recipe/:id", "routes/recipe.$id.jsx"),
] satisfies RouteConfig;
