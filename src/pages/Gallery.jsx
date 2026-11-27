import PageHeader from '../components/PageHeader';
import { gallery } from '../content/photos';
import { photos } from '../content/photos';

const categories = ['Therapies', 'Clinic'];

export default function Gallery() {
  return (
    <>
      <PageHeader eyebrow="Gallery" title="The therapies and the clinic" intro="A look at the spaces and the services at Dermalicious." />
      {categories.map((c) => (
        <section key={c} className="section container" style={{ paddingTop: 0 }} aria-labelledby={`g-${c}`}>
          <h2 id={`g-${c}`}>{c}</h2>
          <ul className="gallery">
            {gallery.filter((g) => g.category === c).map((g) => (
              <li key={g.slot}>
                  <div className="gallery__frame">
                    <img src={photos[g.slot].src} alt={photos[g.slot].alt} loading={g.slot === 'gallery-1' || g.slot === 'gallery-8' ? 'eager' : 'lazy'} decoding="async" />
                  </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
