import { Card, Cards, CountUp, Page, Row, Rows, Section } from '../components/Page';
import { useTranslation } from '../hooks/useTranslation';
import { systemSnapshot as snap, snapshotDateLabel } from '../data/systemSnapshot';

const PRODUCTS = [
  { id: 'studioLink', name: 'Studio Link', href: 'https://studiolink.online/' },
  { id: 'vayla', name: 'Vayla', href: 'https://www.vayla.dance/' },
  { id: 'danceLeveling', name: 'Dance Leveling', href: 'https://danceleveling.com/' },
  { id: 'litebox', name: 'Litebox Parcel', href: 'https://www.liteboxparcel.com/' },
];
const LAYERS = [['agents', snap.agents], ['skills', snap.skills], ['guardrails', snap.guardrails], ['memory', snap.lessons]];

const SystemPage = () => {
  const { t, language } = useTranslation();
  const label = (id) => t(`system.sections.${id}`);
  return (
    <Page
      title={t('system.title')}
      description={t('system.descriptionSeo')}
      lead={t('system.description')}
      facts={[t('system.snapshot', { date: snapshotDateLabel(language) })]}
      index={['layers', 'loop', 'runs', 'openSource'].map(id => [id, label(id)])}
    >
      <Section id="layers" title={label('layers')}>
        <Cards>
          {LAYERS.map(([id, number]) => (
            <Card key={id}>
              <CountUp value={number} />
              <h3>{t(`system.layers.${id}.name`)}</h3>
              <p>{t(`system.layers.${id}.text`)}</p>
            </Card>
          ))}
        </Cards>
      </Section>
      <Section id="loop" title={label('loop')} note={t('system.loop.note')} dark>
        <Cards className="pg-loop">
          {['mistake', 'lesson', 'skill', 'agent'].map(step => (
            <Card key={step} title={t(`system.loop.${step}.title`)}><p>{t(`system.loop.${step}.text`)}</p></Card>
          ))}
        </Cards>
      </Section>
      <Section id="runs" title={label('runs')}>
        <Rows>
          {PRODUCTS.map(({ id, name, href }) => <Row key={id} title={name} text={t(`system.runs.${id}`)} href={href} meta={new URL(href).host.replace('www.', '')} />)}
        </Rows>
      </Section>
      <Section id="openSource" title={label('openSource')} note={t('system.openSource.note')}>
        <Rows>
          <Row title="focus-adhd" text={t('system.openSource.focusAdhd')} href="https://github.com/fercreek/focus-adhd" meta="github.com" />
        </Rows>
      </Section>
    </Page>
  );
};

export default SystemPage;
