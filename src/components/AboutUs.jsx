import Button from './Button';
import { site } from '../content/site';

// The closing "About us" text from the brief: the heading, the first paragraph and the one-line summary.
export default function AboutUs() {
  const a = site.about;
  return (
    <section className="section about-us" aria-labelledby="aboutus-h">
      <div className="container about-us__grid">
        <h2 id="aboutus-h">{a.heading}</h2>
        <div>
          <p className="lead">{a.paragraphs[0]}</p>
          <p className="about-us__closing">{a.closing}</p>
          <Button to="/about" variant="ghost">About us</Button>
        </div>
      </div>
    </section>
  );
}
