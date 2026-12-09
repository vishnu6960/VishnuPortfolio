// Prefixes a public asset path (e.g. "/images/profile.jpg") with the site's base URL,
// so images work both locally ("/") and on GitHub Pages ("/VishnuPortfolio/").
export const asset = (path) => `${import.meta.env.BASE_URL}${String(path).replace(/^\//, '')}`;

// Contact form endpoint: the Express API by default, or a form service on static hosting.
export const CONTACT_URL = import.meta.env.VITE_CONTACT_URL || '/api/contact';
