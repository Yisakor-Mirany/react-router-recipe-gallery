// ---------------------------------------------------------------------------
// routes/_index.jsx — Home Page  (URL: "/")
//
// The underscore prefix and "index" name are React Router conventions that
// make this file the default page rendered at the root URL ("/").
// ---------------------------------------------------------------------------

import { Link } from "react-router";

// Page metadata — React Router uses this to set the browser tab title
export function meta() {
  return [
    { title: "Recipe Gallery — Home" },
    { name: "description", content: "Browse our delicious recipe collection." },
  ];
}

// ---------------------------------------------------------------------------
// Home component
// ---------------------------------------------------------------------------
export default function Home() {
  return (
    <div className="home-container">
      {/* Welcome heading */}
      <h1>
        Welcome to <span>Recipe Gallery</span>
      </h1>

      {/* Short description of what the app does */}
      <p>
        Discover mouth-watering recipes from around the world. Browse our
        growing collection of dishes — click any recipe to see the full details
        and cooking instructions.
      </p>

      {/* Link acts like an <a> tag but navigates without a full page reload */}
      <Link to="/gallery" className="btn-primary">
        Browse Recipes →
      </Link>
    </div>
  );
}
