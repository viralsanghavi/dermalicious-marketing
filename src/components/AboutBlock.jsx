import { Link } from 'react-router-dom';
import ArchImage from './ArchImage';
import Icon from './icons';
import { photos } from '../content/photos';
import { site } from '../content/site';

// About Dermalicious: the words beside one large photograph of the clinic in a soft rounded frame.
export default function AboutBlock() {
  const { heading, paragraphs } = site.intro;
  return (
    <section className="section about-block" aria-labelledby="about-h">
      <div className="container about-block__grid">
        <div>
          <p className="eyebrow eyebrow--rule">About Dermalicious</p>
          <h2 id="about-h">{heading}</h2>
          {paragraphs.map((p) => <p key={p} className="lead-sm">{p}</p>)}
          <Link className="text-link" to="/about">Discover more <Icon name="arrow" size={18} /></Link>
        </div>
        <ArchImage photo={photos.contact} ratio="4 / 5" className="about-block__photo" />
      </div>
    </section>
  );
}
