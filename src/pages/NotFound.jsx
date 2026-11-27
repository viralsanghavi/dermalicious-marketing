import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';

export default function NotFound() {
  usePageMeta('Page not found', 'This page could not be found.');
  return (
    <section className="section container not-found">
      <h1>We could not find that page.</h1>
      <p className="lead">It may have moved. You can return to the home page or see our treatments.</p>
      <Link className="btn btn-primary" to="/">Back to home</Link>
    </section>
  );
}
