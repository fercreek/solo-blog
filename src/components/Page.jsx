import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import PageHead from './PageHead';
import Monterrey from './Monterrey';
import '../styles/monterrey.css';
import '../styles/pages.css';

// The one layout for every inner page. Rules in DESIGN.md, section 4b; styles in styles/pages.css.
const cx = (...names) => names.filter(Boolean).join(' ');

// The last word of a longer title is set in the script face, as on the home page.
const splitTitle = (text) => {
  const words = text.split(' ');
  return words.length > 1 ? [words.slice(0, -1), words.at(-1)] : [words, null];
};

const HeroTitle = ({ text }) => {
  const [words, last] = splitTitle(text);
  return (
    <h1 className={cx('pg-title', text.length > 24 && 'is-long')}>
      {words.map((word, i) => [<span className="pg-word" key={i}><span style={{ '--i': i }}>{word}</span></span>, last || i < words.length - 1 ? ' ' : null])}
      {last && <span className="pg-word"><em style={{ '--i': words.length }}>{last}</em></span>}
    </h1>
  );
};

export const Page = ({ title, description, lead, leadHtml, facts = [], actions, index = [], children }) => (
  <div className="pg">
    <PageHead title={title} description={description} />
    <div className="pg-progress" aria-hidden="true" />
    <header className="pg-hero stage">
      <Monterrey />
      <div className="pg-wrap">
        <HeroTitle text={title} />
        <div className="pg-hero-text">
          {leadHtml ? <p className="lede" dangerouslySetInnerHTML={{ __html: leadHtml }} /> : <p className="lede">{lead}</p>}
          {actions && <div className="pg-actions">{actions}</div>}
        </div>
        <div className="pg-hero-foot">
          {facts.length > 0 && <p className="pg-facts">{facts.map(fact => <span key={fact}>{fact}</span>)}</p>}
          {index.length > 1 && (
            <nav aria-label={title}>
              {index.map(([id, label]) => <a key={id} href={'#' + id}>{label}</a>)}
            </nav>
          )}
        </div>
      </div>
    </header>
    {children}
  </div>
);

export const Section = ({ id, title, note, split, dark, children }) => {
  const [words, last] = splitTitle(title || '');
  return (
    <section id={id} className={cx('pg-sec', split && 'is-split', dark && 'is-dark')}>
      <div className="pg-wrap">
        {title && (
          <header className="pg-head">
            <h2>{words.join(' ')}{last && <> <em>{last}</em></>}</h2>
            {note && <p>{note}</p>}
          </header>
        )}
        <div className="pg-body">{children}</div>
      </div>
    </section>
  );
};

export const Cards = ({ cols = 4, className, children }) => (
  <ul className={cx('pg-cards', className)} style={{ '--n': cols }}>{children}</ul>
);

export const Card = ({ icon, kicker, title, href, children }) => (
  <li className="pg-card">
    {icon && <span className="pg-icon" aria-hidden="true">{icon}</span>}
    {kicker && <p className="pg-kicker">{kicker}</p>}
    {title && <h3>{href ? href.startsWith('/') ? <Link to={href}>{title}</Link> : <a href={href} target="_blank" rel="noopener noreferrer">{title}</a> : title}</h3>}
    {children}
  </li>
);

export const Rows = ({ children }) => <div className="pg-rows">{children}</div>;

// A full-width row. It is a link, a button (onClick) or plain content.
export const Row = ({ id, title, text, meta, href, onClick, action }) => {
  const Tag = href ? 'a' : onClick ? 'button' : 'article';
  const external = href && /^https?:/.test(href);
  return (
    <Tag id={id} className="pg-row" href={href} onClick={onClick} type={onClick ? 'button' : undefined}
      target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>
      <h3>{title}</h3>
      {text && <p>{text}</p>}
      <span className="pg-meta" aria-live={onClick ? 'polite' : undefined}>{meta}{action && <b>{action}</b>}</span>
    </Tag>
  );
};

export const PillLink = ({ href, primary, children }) => (
  <a className={cx('pg-pill', primary && 'is-primary')} href={href}>{children}</a>
);

// The final number is in the HTML; the count only runs when it scrolls into view.
export const CountUp = ({ value, suffix = '' }) => {
  const ref = useRef(null);
  const format = (n) => Math.round(n).toLocaleString('en-US') + suffix;
  useEffect(() => {
    const node = ref.current;
    if (!node || matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let frame;
    const text = (n) => Math.round(n).toLocaleString('en-US') + suffix;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min(1, (now - start) / 1100);
        node.textContent = text(value * (1 - (1 - p) ** 4));
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    observer.observe(node);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); node.textContent = text(value); };
  }, [value, suffix]);
  return <span className="pg-num" ref={ref}>{format(value)}</span>;
};
