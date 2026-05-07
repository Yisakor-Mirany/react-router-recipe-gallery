// ---------------------------------------------------------------------------
// root.jsx — Global layout component
//
// This file wraps every page in the app.  React Router renders child routes
// inside the <Outlet /> component, so anything placed outside <Outlet />
// (like the navbar and footer) stays visible on every page.
// ---------------------------------------------------------------------------

import { Links, Meta, Outlet, Scripts, ScrollRestoration, Link } from "react-router";

// Import our global stylesheet so it applies everywhere
import "./app.css";

// ---------------------------------------------------------------------------
// Layout — the persistent shell around every page
// ---------------------------------------------------------------------------
export function Layout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* React Router injects <title> and other <meta> tags here */}
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        {/* ---- Navigation Bar ---- */}
        <nav className="navbar">
          <span className="navbar-brand">🍽️ Recipe Gallery</span>
          <ul className="navbar-links">
            {/* Link component provides client-side navigation (no full page reload) */}
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/gallery">Gallery</Link>
            </li>
          </ul>
        </nav>

        {/* ---- Page Content ---- */}
        <main className="main-content">
          {children}
        </main>

        {/* ---- Footer ---- */}
        <footer>
          <p>© 2025 Recipe Gallery — Built with React Router v7</p>
        </footer>

        {/* React Router internals — keep these at the bottom of <body> */}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

// ---------------------------------------------------------------------------
// Default export — the root route component.
// <Outlet /> is where each individual page (route) gets rendered.
// ---------------------------------------------------------------------------
export default function App() {
  return <Outlet />;
}
