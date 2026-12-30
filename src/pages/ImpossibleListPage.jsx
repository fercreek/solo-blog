import { useMemo, useState } from 'react';
import ImpossibleList from '../components/ImpossibleList';
import { Card, Cards, CountUp, Page, Section } from '../components/Page';
import { parseImpossibleListContent } from '../utils/contentParser';
import { useLanguage } from '../contexts/LanguageContext';
import { useTranslation } from '../hooks/useTranslation';
import { getImpossibleListData } from '../data/impossibleListTranslations';

const ImpossibleListPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');
  const { language } = useLanguage();
  const { t } = useTranslation();

  const impossibleListDataTranslated = useMemo(() => getImpossibleListData(language), [language]);
  const sections = useMemo(() => parseImpossibleListContent(impossibleListDataTranslated), [impossibleListDataTranslated]);

  const stats = useMemo(() => {
    let totalGoals = 0;
    let completedGoals = 0;
    let inProgressGoals = 0;

    sections.forEach(section => {
      section.goals.forEach(goal => {
        totalGoals++;
        if (goal.completed) {
          completedGoals++;
        } else {
          inProgressGoals++;
        }

        if (goal.subGoals) {
          goal.subGoals.forEach(subGoal => {
            totalGoals++;
            if (subGoal.completed) {
              completedGoals++;
            } else {
              inProgressGoals++;
            }
          });
        }
      });
    });

    return {
      total: totalGoals,
      completed: completedGoals,
      inProgress: inProgressGoals,
      completionRate: totalGoals > 0 ? Math.round((completedGoals / totalGoals) * 100) : 0
    };
  }, [sections]);

  const recentGoals = useMemo(() => {
    const recent = [];
    for (const section of sections) {
      const tl = section.title.toLowerCase();
      if (!(tl.includes('last completed') || tl.includes('current focus') || tl.includes('últimas metas') || tl.includes('enfoques actual'))) continue;
      for (const goal of section.goals) {
        if (goal.completed) {
          recent.push(goal.text);
          if (recent.length >= 5) return recent;
        }
        if (goal.subGoals) {
          for (const sg of goal.subGoals) {
            if (sg.completed) {
              recent.push(sg.text);
              if (recent.length >= 5) return recent;
            }
          }
        }
      }
    }
    return recent;
  }, [sections]);

  const link = `<a href="https://impossiblehq.com/impossible-list/" target="_blank" rel="noopener noreferrer">${t('impossibleList.linkText')}</a>`;
  return (
    <Page
      title={t('impossibleList.title')}
      description={t('impossibleList.description', { link: t('impossibleList.linkText') })}
      leadHtml={t('impossibleList.description', { link })}
      index={[['recent', t('impossibleList.recentPreview.title')], ['goals', t('impossibleList.stats.totalGoals')]]}
    >
      <Section id="stats">
        <Cards>
          {[['total', 'totalGoals'], ['completed', 'completed'], ['inProgress', 'inProgress'], ['completionRate', 'completionRate', '%']].map(([id, label, suffix]) => (
            <Card key={id}><CountUp value={stats[id]} suffix={suffix} /><h3>{t(`impossibleList.stats.${label}`)}</h3></Card>
          ))}
        </Cards>
      </Section>
      {recentGoals.length > 0 && (
        <Section id="recent" title={t('impossibleList.recentPreview.title')} note={t('impossibleList.recentPreview.subtitle')} dark>
          <div className="pg-rows">
            {recentGoals.map(text => <article className="pg-row is-text" key={text}><h3 dangerouslySetInnerHTML={{ __html: text }} /></article>)}
          </div>
        </Section>
      )}
      <Section id="goals" title={t('impossibleList.stats.totalGoals')}>
        <div className="pg-tools">
          <input type="search" aria-label={t('impossibleList.search.placeholder')} placeholder={t('impossibleList.search.placeholder')}
            value={searchTerm} onChange={event => setSearchTerm(event.target.value)} />
          {['all', 'completed', 'progress'].map(id => (
            <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)}>{t(`impossibleList.filters.${id}`)}</button>
          ))}
        </div>
        <ImpossibleList sections={sections} searchTerm={searchTerm} filter={filter} />
      </Section>
    </Page>
  );
};

export default ImpossibleListPage;
