// ---------------------------------------------------------------------------
// routes/gallery.jsx — Recipe Gallery Page  (URL: "/gallery")
//
// Displays all recipes as a grid of clickable cards.
// Clicking a card navigates to the individual recipe detail page.
// ---------------------------------------------------------------------------

import { Link } from "react-router";

// Import our recipe data from the shared data file
import recipes from "../data/recipes.js";

// Page metadata
export function meta() {
  return [
    { title: "Recipe Gallery — All Recipes" },
    { name: "description", content: "Browse all available recipes." },
  ];
}

// ---------------------------------------------------------------------------
// Gallery component
// ---------------------------------------------------------------------------
export default function Gallery() {
  return (
    <div className="gallery-container">
      <h2>All Recipes</h2>
      <p className="subtitle">Click on any recipe to see the full details.</p>

      {/* ---- Recipe Grid ---- */}
      <div className="recipe-grid">
        {recipes.map((recipe) => (
          /*
           * Each card is wrapped in a <Link> so the whole card is clickable.
           * We use a template literal to build the URL: /recipe/1, /recipe/2 …
           */
          <Link to={`/recipe/${recipe.id}`} key={recipe.id} className="recipe-card">
            {/* Recipe thumbnail image */}
            <img src={recipe.image} alt={recipe.title} />

            {/* Card text content */}
            <div className="card-body">
              <h3>{recipe.title}</h3>
              <p>{recipe.description}</p>
              <span className="card-link-hint">View Recipe →</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
