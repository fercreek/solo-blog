import { FaCoins, FaDumbbell, FaMusic, FaPenFancy } from 'react-icons/fa';
import { Card, Cards, Page, PillLink, Row, Rows, Section } from '../components/Page';
import CcAccess from '../components/CcAccess';
import { processMarkdownText } from '../utils/contentParser';
import { useTranslation } from '../hooks/useTranslation';
import { danceEvents, getDanceStats, improvEvents } from '../data/danceEvents';

const SYSTEMS = [
  ['studioLink', 'https://studiolink.online/'],
  ['vayla', 'https://www.vayla.dance/'],
  ['danceLeveling', 'https://danceleveling.com/'],
  ['litebox', 'https://www.liteboxparcel.com/'],
];
const HOBBIES = [['dancing', <FaMusic />], ['workingOut', <FaDumbbell />], ['writing', <FaPenFancy />], ['trading', <FaCoins />]];
const TALKS = [
  'FIME UANL September 4, 2015 - [Qué es git?](https://docs.google.com/presentation/d/1nM6y1TTKOk28Pk_Cv4lmCmLRpWqLJLozD6x__rvxN5Y/edit?usp=sharing)',
  'Code Crafters MTY April 12, 2019 - [Lightning Talks - How to make a blog with Hugo and Github pages](https://docs.google.com/presentation/d/16Np6grMtFSlnfoJ-KsN91QPb_NESclMR3AWw9Jc6MFE/edit?usp=sharing)',
];
const markup = (text) => ({ __html: processMarkdownText(text) });

const AboutPage = () => {
  const { t } = useTranslation();
  const { congresses, gold, silver, bronze } = getDanceStats();
  return (
    <Page
      title={t('about.title')}
      description={t('about.description')}
      lead={t('about.description')}
      facts={[t('about.location')]}
      index={[
        ['professional-trajectory', t('about.bio.title')],
        ['systems', t('about.systems.title')],
        ['beyond', t('about.closerLook.title')],
        ['exhibitions', t('about.exhibitions.title')],
      ]}
    >
      <Section id="professional-trajectory" title={t('about.bio.title')} split>
        <div className="pg-prose">
          <p>{t('about.bio.intro')}</p>
          <p>{t('about.bio.background')}</p>
        </div>
        <div className="pg-actions">
          <PillLink href="https://blog.fercontreras.com/posts/del-primer-commit-al-dia-de-competencia/">{t('about.bio.article')}</PillLink>
        </div>
      </Section>
      <CcAccess />
      <Section id="systems" title={t('about.systems.title')} note={t('about.systems.subtitle')}>
        <Rows>
          {SYSTEMS.map(([id, href]) => (
            <Row key={id} title={t(`about.systems.${id}.name`)} text={t(`about.systems.${id}.detail`)} href={href} meta={t('common.status.inProduction')} />
          ))}
        </Rows>
      </Section>
      <Section id="beyond" title={t('about.closerLook.title')} split>
        <div className="pg-prose">
          {[1, 2, 3].map(n => <p key={n}>{t(`about.closerLook.text${n}`)}</p>)}
        </div>
      </Section>
      <Section id="hobbies" title={t('about.hobbies.title')} dark>
        <Cards>{HOBBIES.map(([id, icon]) => <Card key={id} icon={icon} title={t(`about.hobbies.${id}`)} />)}</Cards>
      </Section>
      <Section id="exhibitions" title={t('about.exhibitions.title')}>
        <div className="pg-sub">
          <h3>{t('about.exhibitions.dance')}</h3>
          <p>{t('about.exhibitions.danceStats', { congresses, gold, silver, bronze })}</p>
        </div>
        <div className="pg-acc">
          {danceEvents.map(event => (
            <details key={event.id}>
              <summary>{event.title}<span>{event.singleLine ? event.summary : t('about.exhibitions.danceResults', { count: event.count })}</span></summary>
              <ul>{(event.singleLine ? [event.html] : event.items).map(item => <li key={item}><span dangerouslySetInnerHTML={markup(item)} /></li>)}</ul>
            </details>
          ))}
        </div>
        <div className="pg-sub">
          <h3>{t('about.exhibitions.improv')}</h3>
          <p>{t('about.exhibitions.improvSummary')}</p>
        </div>
        <Cards cols={3}>
          {improvEvents.map(({ id, title, result, href }) => <Card key={id} title={title} href={href}><p>{result}</p></Card>)}
        </Cards>
        <div className="pg-sub"><h3>{t('about.exhibitions.programming')}</h3></div>
        <Cards cols={2} className="pg-inline">
          {TALKS.map(talk => <Card key={talk}><p dangerouslySetInnerHTML={markup(talk)} /></Card>)}
        </Cards>
      </Section>
    </Page>
  );
};

export default AboutPage;
