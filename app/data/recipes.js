// ---------------------------------------------------------------------------
// Sample recipe data used across the entire application.
// Each recipe has a unique id, a title, an image URL, and a description.
// We use free placeholder images from Unsplash so the app works offline-free.
// ---------------------------------------------------------------------------

const recipes = [
  {
    id: 1,
    title: "Classic Spaghetti Bolognese",
    image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=600&q=80",
    description:
      "A hearty Italian meat sauce slow-simmered with tomatoes, onions, and a rich blend of herbs, served over al dente spaghetti.",
  },
  {
    id: 2,
    title: "Avocado Toast with Poached Eggs",
    image: "https://images.unsplash.com/photo-1551248429-40975aa4de74?w=600&q=80",
    description:
      "Creamy smashed avocado on toasted sourdough, topped with perfectly poached eggs, red pepper flakes, and a drizzle of olive oil.",
  },
  {
    id: 3,
    title: "Chicken Tikka Masala",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=80",
    description:
      "Tender chunks of marinated chicken in a velvety, spiced tomato-cream sauce — a crowd-pleasing Indian-inspired classic.",
  },
  {
    id: 4,
    title: "Homemade Margherita Pizza",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&q=80",
    description:
      "Thin, crispy crust topped with san marzano tomato sauce, fresh mozzarella, and fragrant basil leaves straight from the garden.",
  },
  {
    id: 5,
    title: "Berry Smoothie Bowl",
    image: "https://images.unsplash.com/photo-1494597564530-871f2b93ac55?w=600&q=80",
    description:
      "A vibrant, thick smoothie base of mixed berries and banana, topped with granola, fresh fruit, and a swirl of honey.",
  },
  {
    id: 6,
    title: "Beef Tacos with Pico de Gallo",
    image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=600&q=80",
    description:
      "Seasoned ground beef nestled in warm corn tortillas, finished with fresh pico de gallo, shredded cheese, and lime crema.",
  },
];

export default recipes;
