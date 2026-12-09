import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="container not-found">
      <p className="not-found__code gradient-text">404</p>
      <h1 className="page-title">This page doesn’t exist.</h1>
      <p className="lead">The link may be broken, or the page may have moved.</p>
      <Link to="/" className="btn btn-primary">Back to home</Link>
    </section>
  );
}
