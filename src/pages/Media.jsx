import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';

// Media coverage and logos are supplied by the clinic.
const coverage = [];

export default function Media() {
  return (
    <>
      <PageHeader eyebrow="Media presence" title="Dermalicious in the media" />
      <section className="section container container--narrow" style={{ paddingTop: 0 }}>
        {coverage.length === 0 && (
          <p className="empty-state">Media coverage will be listed here. For press enquiries, please <Link to="/contact">contact the clinic</Link>.</p>
        )}
      </section>
    </>
  );
}
