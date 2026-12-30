import { useTranslation } from '../hooks/useTranslation';
import { PillLink, Section } from './Page';

// Direct access to the Contreras Code cases and monthly support (copy already published on contrerascode.com).
export default function CcAccess() {
  const { t } = useTranslation();
  return (
    <Section id="contreras-code" title={t('cc.kicker')} note={t('cc.note')} dark>
      <p className="pg-statement">{t('cc.text')}</p>
      <div className="pg-actions">
        <PillLink primary href={t('cc.casesUrl')}>{t('cc.cases')}</PillLink>
        <PillLink href={t('cc.monthlyUrl')}>{t('cc.monthly')}</PillLink>
        <PillLink href={t('cc.talkUrl')}>{t('cc.talk')}</PillLink>
      </div>
    </Section>
  );
}
