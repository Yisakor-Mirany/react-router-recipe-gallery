# Recipe Gallery

A multi-page recipe browsing app built with **React Router v7** and file-based routing. Created as a college assignment to demonstrate modern React routing concepts.

## Pages

| Route | File | Description |
|---|---|---|
| `/` | `routes/_index.jsx` | Home page with a link to the gallery |
| `/gallery` | `routes/gallery.jsx` | Grid of all recipe cards |
| `/recipe/:id` | `routes/recipe.$id.jsx` | Individual recipe detail page |

## Project Structure

```
app/
├── data/
│   └── recipes.js        # Sample recipe data (6 recipes)
├── routes/
│   ├── _index.jsx        # Home page
│   ├── gallery.jsx       # Recipe gallery grid
│   └── recipe.$id.jsx    # Recipe detail page
├── routes.ts             # Route manifest
├── root.jsx              # Global layout (navbar + footer)
└── app.css               # Global styles
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Built With

- [React Router v7](https://reactrouter.com/) — file-based routing and SSR
- [Vite](https://vitejs.dev/) — dev server and bundler
- Plain CSS — no UI framework
