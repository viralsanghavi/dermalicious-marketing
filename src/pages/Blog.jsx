import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';

// Articles are written by the clinic. Until the first one is added here, the page says so plainly.
const posts = [];

export default function Blog() {
  return (
    <>
      <PageHeader eyebrow="Blogs" title="Notes on skin, hair and wellbeing" />
      <section className="section container container--narrow" style={{ paddingTop: 0 }}>
        {posts.length === 0 && (
          <p className="empty-state">Our first articles are being prepared. In the meantime, the <Link to="/faq">FAQs</Link> answer common questions, or you can <Link to="/contact">contact the clinic</Link>.</p>
        )}
      </section>
    </>
  );
}
