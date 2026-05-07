// ---------------------------------------------------------------------------
// routes/recipe.$id.jsx — Recipe Detail Page  (URL: "/recipe/:id")
//
// The "$id" segment in the filename is React Router's convention for a
// dynamic URL parameter.  When the user visits /recipe/3, React Router
// makes "3" available via useParams() as params.id.
// ---------------------------------------------------------------------------

import { useParams, Link } from "react-router";

// Import the shared recipe data
import recipes from "../data/recipes.js";

// Page metadata — we dynamically set the title based on the recipe found
export function meta({ params }) {
  // Try to find the matching recipe so we can use its title
  const recipe = recipes.find((r) => r.id === Number(params.id));
  return [
    { title: recipe ? `${recipe.title} — Recipe Gallery` : "Recipe Not Found" },
  ];
}

// ---------------------------------------------------------------------------
// RecipeDetail component
// ---------------------------------------------------------------------------
export default function RecipeDetail() {
  // useParams() reads the dynamic segments from the URL
  // e.g. visiting /recipe/2 gives us { id: "2" }
  const { id } = useParams();

  // Convert id from a string to a number so .find() works correctly
  const recipe = recipes.find((r) => r.id === Number(id));

  // ---- Recipe Not Found ----
  // If no matching recipe exists, show a friendly error message
  if (!recipe) {
    return (
      <div className="not-found">
        <h2>Recipe Not Found</h2>
        <p>We couldn't find a recipe with that ID.</p>
        {/* Let the user navigate back to the gallery */}
        <Link to="/gallery" className="btn-primary" style={{ marginTop: "1.5rem" }}>
          ← Back to Gallery
        </Link>
      </div>
    );
  }

  // ---- Recipe Found ----
  return (
    <div className="recipe-detail">
      {/* Back navigation link */}
      <Link to="/gallery" className="back-link">
        ← Back to Gallery
      </Link>

      {/* Recipe hero image */}
      <img src={recipe.image} alt={recipe.title} />

      {/* Recipe title */}
      <h1>{recipe.title}</h1>

      {/* Recipe description */}
      <p className="recipe-description">{recipe.description}</p>

      {/* Placeholder section for cooking instructions */}
      <div className="instructions-section">
        <h2>Cooking Instructions</h2>
        <p>
          Full step-by-step instructions coming soon! Check back later for the
          complete guide on how to make this delicious dish.
        </p>
      </div>
    </div>
  );
}
