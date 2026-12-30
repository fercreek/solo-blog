import { Link } from 'react-router-dom';
import { useTranslation } from '../hooks/useTranslation';
import { isSnapshotStale, systemSnapshot } from '../data/systemSnapshot';
import PageHead from '../components/PageHead';
import Monterrey from '../components/Monterrey';
import '../styles/monterrey.css';

export default function HomePage() {
  const { t, language } = useTranslation();
  const txt = (es, en) => language === 'es' ? es : en;
  const blog = 'https://blog.fercontreras.com/' + txt('', 'en/');
  const intro = txt(
    'Agentic AI Architect en Monterrey. Construyo productos con agentes de IA y los opero en producción, para academias, competencias de baile y logística. También escribo y bailo salsa y bachata.',
    'Agentic AI Architect in Monterrey. I build AI-native products and run them in production, for dance studios, competitions and logistics. I also write and dance salsa and bachata.'
  );
  const areas = [
    ['products', txt('Productos', 'Products'),
      txt('Studio Link gestiona academias de baile. Vayla reúne las calificaciones de los jueces en competencias de danza. Dance Leveling organiza competencias de improvisación Jack & Jill.', 'Studio Link manages dance studios. Vayla collects judges’ scores at dance competitions. Dance Leveling runs Jack & Jill improvisation contests.'),
      [['Studio Link', 'https://studiolink.online/'], ['Vayla', 'https://www.vayla.dance/'], ['Dance Leveling', 'https://danceleveling.com/']]],
    ['projects', t('common.nav.projects'),
      txt('Software hecho para un cliente. En Litebox Parcel trabajé en la arquitectura del sistema de envíos.', 'Software built for a client. I worked on the architecture of the Litebox Parcel shipping system.'),
      [['Litebox Parcel', 'https://www.liteboxparcel.com/'], [txt('Trayectoria', 'Portfolio'), '/projects']]],
    ['services', txt('Servicios', 'Services'),
      txt('En Contreras Code desarrollamos sistemas a la medida y damos soporte a los equipos que los usan.', 'At Contreras Code we build custom software and support the teams who use it.'),
      [['Contreras Code', 'https://www.contrerascode.com/' + txt('', 'en')], [t('cc.cases'), t('cc.casesUrl')], [t('cc.monthly'), t('cc.monthlyUrl')], [t('cc.talk'), t('cc.talkUrl')]]],
    ['agency', txt('Agencia', 'Agency'),
      txt('En Agencia Cero trabajamos el contenido de redes y la atención por WhatsApp.', 'At Agencia Cero we work on social media content and WhatsApp customer service.'),
      [['Agencia Cero', 'https://www.agenciacero.com.mx/']]]
  ];
  const guide = [
    {
      id: 'products',
      question: txt('¿Qué herramienta necesito para mi evento?', 'Which tool fits my event?'),
      answer: txt('Para evaluar coreografías con tu reglamento uso Vayla. Para una competencia de improvisación en formato Jack & Jill uso Dance Leveling.', 'I use Vayla to score choreographies under your rules and Dance Leveling for improvised Jack & Jill competitions.'),
      link: ['#products', txt('Ver productos', 'Explore products')]
    },
    {
      id: 'blog',
      question: txt('¿Dónde puedo ver cómo trabajas?', 'Where can I see how you work?'),
      answer: txt('En mi trayectoria reúno los proyectos. En el blog cuento cómo pasé de programar en Python a crear software para academias y competencias.', 'My portfolio covers the projects. On the blog I explain how I went from writing Python to building software for studios and competitions.'),
      link: [blog + 'posts/del-primer-commit-al-dia-de-competencia/', txt('Leer la historia', 'Read the story')]
    }
  ];
  const questions = guide.map(({ question, answer }) => ({
    '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer }
  }));
  return <div className="profile-home">
    <PageHead title="Agentic AI Architect" description={intro} />
    <section className="stage home">
      <Monterrey />
      <div className="profile-wrap inner">
        <div className="intro">
          <h1 className="signature"><span>Fernando</span> <strong>Contreras</strong></h1>
          <p className="lede">{intro}</p>
          <div className="actions">
            <a href="#work" className="line-link deep-link">{txt('Ver mi trabajo', 'Explore my work')}</a>
            <a href={blog} className="line-link">{txt('Leer el blog', 'Read the blog')}</a>
          </div>
        </div>
        <div className="base">
          <nav aria-label={txt('Perfil', 'Profile')}>
            <a href="https://github.com/fercreek">GitHub ↗</a>
            <a href="https://linkedin.com/in/fercreek">LinkedIn ↗</a>
            <Link to="/about">{t('common.nav.about')} ↗</Link>
          </nav>
          <span>MONTERREY &nbsp; / &nbsp; {txt('MÉXICO', 'MEXICO')}</span>
        </div>
      </div>
    </section>
    <section id="work">
      <div className="profile-wrap">
        <p className="kicker">{txt('Mi trabajo', 'My work')}</p>
        <h2>{txt('Lo que ', 'What I ')}<em>{txt('construyo.', 'build.')}</em></h2>
        {areas.map(([id, title, description, links], index) =>
          <article key={id} id={id}>
            <h3><small>0{index + 1}</small>{title}</h3>
            <p>{description}</p>
            <div>{links.map(([label, url]) => url.startsWith('/')
              ? <Link key={url} to={url}>{label} ↗</Link>
              : <a key={url} href={url}>{label} ↗</a>)}</div>
          </article>
        )}
      </div>
    </section>
    <section className="profile-wrap reader-guide" aria-label={txt('Preguntas','Questions')}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':'FAQPage',mainEntity:questions})}} />
      {guide.map(({ id, question, answer, link: [href, label] }) => <details key={id}>
        <summary>{question}</summary><p>{answer}</p>
        <a href={href}>{label} ↗</a>
      </details>)}
    </section>
    <aside className="profile-wrap profile-system">
      <p className="kicker">{t('home.system.label')}</p>
      <p>{t('home.system.text')}</p>
      {!isSnapshotStale() && <p>{systemSnapshot.agents} {t('home.system.agents')} · {systemSnapshot.skills} {t('home.system.skills')}</p>}
      <Link to="/system" className="line-link">{t('home.system.cta')}</Link>
    </aside>
  </div>;
}
