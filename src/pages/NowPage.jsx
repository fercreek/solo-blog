import styled from 'styled-components';
import { useReducedMotion } from 'framer-motion';
import {
  PageContainer,
  PageHeader,
  PageTitle,
  ContentWrapper,
  PageDescription,
  BadgeRow,
  SectionLabel,
  CardGrid
} from '../components/PageComponents';
import { SystemPanel, SystemBadge, sys } from '../components/system';
import { FaCode, FaDumbbell, FaChartLine, FaUsers, FaBullseye, FaLaptopCode, FaProjectDiagram, FaCoins, FaMusic, FaRocket, FaCalendarAlt } from 'react-icons/fa';
import { useTranslation } from '../hooks/useTranslation';
import { useLanguage } from '../contexts/LanguageContext';
import PageHead from '../components/PageHead';
import NowCard from '../components/NowCard';
import { formatDate } from '../utils/formatDate';

const HighlightText = styled.p`
  font-family: ${sys.font.body};
  color: ${sys.color.text};
  font-size: 1.05rem;
  line-height: 1.85;
  margin: 0;

  @media (max-width: 768px) {
    font-size: 1rem;
    line-height: 1.7;
  }
`;

const FocusIcon = styled.div`
  font-size: 1.4rem;
  color: ${sys.color.cyan};
  filter: drop-shadow(0 0 7px rgba(56, 189, 248, 0.6));
  flex-shrink: 0;
  display: flex;
  align-items: center;
  transition: filter 0.3s ease;
`;

const FocusText = styled.p`
  font-family: ${sys.font.body};
  font-size: 1rem;
  color: ${sys.color.text};
  line-height: 1.55;
  margin: 0;
  flex: 1;
`;

const FocusRow = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 1rem;
`;

// ─── helpers ──────────────────────────────────────────────────────────────────
const getActivityType = (title) => {
  const t = title.toLowerCase();
  if (t.includes('backend') || t.includes('development')) return 'backend';
  if (t.includes('side') || t.includes('project')) return 'sideProjects';
  if (t.includes('trading') || t.includes('crypto')) return 'trading';
  if (t.includes('danc')) return 'dancing';
  return 'default';
};

const getFocusIcon = (focusText) => {
  const text = focusText.toLowerCase();
  if (text.includes('revenue') || text.includes('studio link')) return <FaProjectDiagram />;
  if (text.includes('framework') || text.includes('mvp')) return <FaRocket />;
  if (text.includes('autonomous') || text.includes('agent') || text.includes('autónomo')) return <FaProjectDiagram />;
  if (text.includes('baile') || text.includes('danc')) return <FaMusic />;
  if (text.includes('trader') || text.includes('trading')) return <FaCoins />;
  if (text.includes('builder') || text.includes('elegant') || text.includes('elegante')) return <FaBullseye />;
  if (text.includes('hábito') || text.includes('habit')) return <FaCalendarAlt />;
  if (text.includes('delegar') || text.includes('delegat')) return <FaUsers />;
  if (text.includes('productividad') || text.includes('productivity')) return <FaRocket />;
  return <FaBullseye />;
};

// Update this whenever the /now content changes (month index is 0-based).
const NOW_LAST_UPDATED = new Date(2026, 9, 8);

const NowPage = () => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const r = useReducedMotion();

  const currentActivities = [
    {
      icon: <FaLaptopCode />,
      title: t('now.currentActivities.agentSystem.title'),
      description: t('now.currentActivities.agentSystem.description')
    },
    {
      icon: <FaProjectDiagram />,
      title: t('now.currentActivities.sideProjects.title'),
      description: t('now.currentActivities.sideProjects.description')
    },
    {
      icon: <FaCoins />,
      title: t('now.currentActivities.trading.title'),
      description: t('now.currentActivities.trading.description')
    },
    {
      icon: <FaMusic />,
      title: t('now.currentActivities.dancing.title'),
      description: t('now.currentActivities.dancing.description')
    }
  ];

  const currentFocus = [
    t('now.focus.item1'),
    t('now.focus.item2'),
    t('now.focus.item3'),
    t('now.focus.item4'),
    t('now.focus.item5')
  ];

  return (
    <PageContainer>
      <PageHead title={t('now.title')} description={t('now.descriptionSeo')} />
      <PageHeader>
        <PageTitle>{t('now.title')}</PageTitle>
        <PageDescription dangerouslySetInnerHTML={{
          __html: t('now.description', {
            sivers: '<a href="https://sivers.org/now" target="_blank" rel="noopener noreferrer">Derek Sivers</a>',
            frank: '<a href="https://collegeinfogeek.com/now/" target="_blank" rel="noopener noreferrer">Thomas Frank</a>'
          })
        }} />
      </PageHeader>

      <ContentWrapper>
        <BadgeRow>
          <SystemBadge $variant="amber">{t('now.location')}</SystemBadge>
          <SystemBadge $variant="amber">{t('now.lastUpdated', { date: formatDate(NOW_LAST_UPDATED, language) })}</SystemBadge>
        </BadgeRow>

        {/* ── Highlight panel ───────────────────────── */}
        <SystemPanel
          $reduced={r}
          initial={r ? false : { opacity: 0, y: 24 }}
          whileInView={r ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0, 0.2, 0.2, 1] }}
        >
          <HighlightText>
            {t('now.highlight')}
          </HighlightText>
        </SystemPanel>

        {/* ── Current activities ───────────────────────────────── */}
        <SectionLabel>{t('now.currentActivities.title')}</SectionLabel>
        <CardGrid $cols={4}>
          {currentActivities.map((activity, index) => (
            <NowCard
              key={index}
              type={getActivityType(activity.title)}
              icon={activity.icon}
              title={activity.title}
              description={activity.description}
              delay={`${index * 0.08}s`}
            />
          ))}
        </CardGrid>

        {/* ── Current focus ────────────────────────────────────── */}
        <SectionLabel>
          {t('now.focus.title')}
        </SectionLabel>
        <CardGrid $cols={3}>
          {currentFocus.map((focus, index) => (
            <SystemPanel
              key={index}
              $compact
              $reduced={r}
              initial={r ? false : { opacity: 0, y: 20 }}
              whileInView={r ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, ease: [0, 0.2, 0.2, 1], delay: r ? 0 : index * 0.07 }}
            >
              <FocusRow>
                <FocusIcon>{getFocusIcon(focus)}</FocusIcon>
                <FocusText>{focus}</FocusText>
              </FocusRow>
            </SystemPanel>
          ))}
        </CardGrid>
      </ContentWrapper>
    </PageContainer>
  );
};

export default NowPage;
