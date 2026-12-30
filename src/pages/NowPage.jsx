import { FaCoins, FaMusic, FaPenFancy, FaRobot, FaStore, FaTrophy } from 'react-icons/fa';
import { Card, Cards, Page, Section } from '../components/Page';
import { useTranslation } from '../hooks/useTranslation';
import { formatDate } from '../utils/formatDate';

// Update this whenever the /now content changes (month index is 0-based). Same content as blog.fercontreras.com/now.
const NOW_LAST_UPDATED = new Date(2026, 11, 30);
const BLOG = 'https://blog.fercontreras.com/';
const activities = (prefix) => [
  ['agentSystem', <FaRobot />, '/system'],
  ['studioLink', <FaStore />, 'https://studiolink.online/'],
  ['judging', <FaTrophy />],
  ['writing', <FaPenFancy />, `${BLOG}${prefix}posts/del-primer-commit-al-dia-de-competencia/`],
  ['trading', <FaCoins />],
  ['dancing', <FaMusic />, `${BLOG}${prefix}dance/`],
];
const outside = (href, name) => `<a href="${href}" target="_blank" rel="noopener noreferrer">${name}</a>`;

const NowPage = () => {
  const { t, language } = useTranslation();
  return (
    <Page
      title={t('now.title')}
      description={t('now.descriptionSeo')}
      leadHtml={t('now.description', {
        sivers: outside('https://sivers.org/now', 'Derek Sivers'),
        frank: outside('https://collegeinfogeek.com/now/', 'Thomas Frank'),
      })}
      facts={[t('now.location'), t('now.lastUpdated', { date: formatDate(NOW_LAST_UPDATED, language) })]}
      index={[['activities', t('now.currentActivities.title')], ['focus', t('now.focus.title')]]}
    >
      <Section id="activities" title={t('now.currentActivities.title')}>
        <Cards cols={3}>
          {activities(language === 'es' ? '' : 'en/').map(([id, icon, href]) => (
            <Card key={id} icon={icon} href={href} title={t(`now.currentActivities.${id}.title`)}>
              <p>{t(`now.currentActivities.${id}.description`)}</p>
            </Card>
          ))}
        </Cards>
      </Section>
      <Section id="focus" title={t('now.focus.title')} dark>
        <div className="pg-rows">
          {[1, 2, 3, 4, 5].map(n => <article className="pg-row is-text" key={n}><h3>{t(`now.focus.item${n}`)}</h3></article>)}
        </div>
      </Section>
    </Page>
  );
};

export default NowPage;
