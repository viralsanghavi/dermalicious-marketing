import { Fragment } from 'react';
import PageHeader from '../components/PageHeader';
import { legal } from '../content/legal';
import { routes } from '../routes';
import { site } from '../content/site';

// Turn the clinic email and phone inside legal copy into links.
const linkify = (text) =>
  text.split(new RegExp(`(${site.email}|\\${site.phone})`)).map((part, i) =>
    part === site.email ? <a key={i} href={`mailto:${site.email}`}>{part}</a>
    : part === site.phone ? <a key={i} href={site.phoneHref}>{part}</a>
    : part);

const list = (items) => items && <ul className="legal__bullets">{items.map((b) => <li key={b}>{linkify(b)}</li>)}</ul>;
const paras = (items) => items && items.map((p) => <p key={p}>{linkify(p)}</p>);

export default function Legal({ doc }) {
  const title = routes.find((r) => r.path === `/${doc}`).title;
  const sections = legal[doc];
  return (
    <>
      <PageHeader eyebrow="Legal" title={title} />
      <article className="section container container--narrow legal" style={{ paddingTop: 0 }}>
        {sections.map((s, i) => (
          <Fragment key={s.heading}>
            {i > 0 && (s.sub ? <h3>{s.heading}</h3> : <h2>{s.heading}</h2>)}
            {paras(s.paragraphs)}
            {list(s.bullets)}
            {paras(s.after)}
          </Fragment>
        ))}
      </article>
    </>
  );
}
