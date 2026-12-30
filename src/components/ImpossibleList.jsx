import { useTranslation } from '../hooks/useTranslation';

// Dates are written as _(May 2022)_ in the source.
const clean = (text) => text.replace(/_(\([^)]*\))_/g, ' $1').replace(/ {2,}/g, ' ');

const Goal = ({ goal }) => (
  <li className={goal.completed ? 'is-done' : undefined}>
    <span dangerouslySetInnerHTML={{ __html: clean(goal.text) }} />
    {goal.subGoals?.length > 0 && <ul>{goal.subGoals.map((sub, i) => <Goal key={i} goal={sub} />)}</ul>}
  </li>
);

const ImpossibleList = ({ sections, searchTerm = '', filter = 'all' }) => {
  const { t } = useTranslation();
  const term = searchTerm.toLowerCase();
  const byState = (goal) => filter === 'all' || goal.completed === (filter === 'completed');
  const byText = (goal) => goal.text.toLowerCase().includes(term);
  const visible = sections.map(section => ({
    ...section,
    goals: section.goals
      .filter(goal => byState(goal) && (byText(goal) || goal.subGoals?.some(byText)))
      .map(goal => ({ ...goal, subGoals: goal.subGoals?.filter(sub => byState(sub) && byText(sub)) })),
  })).filter(section => section.goals.length > 0);

  if (!visible.length) return <p className="pg-statement" role="status">{t('impossibleList.noResults')}</p>;
  return (
    <div className="pg-goals">
      {visible.map(section => (
        <section className={'pg-goal' + (section.goals.length > 12 ? ' is-wide' : '')} key={section.title}>
          <h3>{section.title}</h3>
          <ul>{section.goals.map((goal, i) => <Goal key={i} goal={goal} />)}</ul>
        </section>
      ))}
    </div>
  );
};

export default ImpossibleList;
