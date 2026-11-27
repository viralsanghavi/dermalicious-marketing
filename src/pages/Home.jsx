import Hero from '../components/Hero';
import AboutBlock from '../components/AboutBlock';
import Pillars from '../components/Pillars';
import TreatmentCards from '../components/TreatmentCards';
import Founder from '../components/Founder';
import Reviews from '../components/Reviews';
import GalleryStrip from '../components/GalleryStrip';
import AboutUs from '../components/AboutUs';
import FaqPreview from '../components/FaqPreview';
import ContactBlock from '../components/ContactBlock';
import { reviews } from '../content/reviews';

// The story in the brief's order: hero, about, treatments, experts, reviews, then the bottom links.
export default function Home() {
  return (
    <>
      <Hero />
      <AboutBlock />
      <Pillars />
      <section className="section treatments-block" aria-labelledby="treatments-h">
        <div className="container t-head">
          <p className="eyebrow">Explore our treatments</p>
          <h2 id="treatments-h">A range of aesthetics and wellness treatments</h2>
          <TreatmentCards />
        </div>
      </section>
      <Founder />
      <Reviews items={reviews} />
      <GalleryStrip />
      <AboutUs />
      <FaqPreview />
      <ContactBlock heading="Location and contact" />
    </>
  );
}
