import styled from 'styled-components';
import { useTranslation } from '../hooks/useTranslation';
import { SectionLabel } from './PageComponents';
import { SystemPanel, SystemButton, sys } from './system';

// Direct access to the Contreras Code cases and monthly support (copy already published on contrerascode.com).
const Text = styled.p`
  margin: 0;
  font-size: 1.0625rem;
  line-height: 1.7;
  color: ${sys.color.text};
`;

const Lead = styled.div`
  display: grid;
  gap: 0.75rem 2.5rem;

  @media (min-width: 900px) {
    grid-template-columns: 1fr auto;
    align-items: end;
  }
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1.25rem;
`;

const Note = styled.p`
  margin: 0;
  font-size: 0.9375rem;
  color: ${sys.color.muted};
`;

export default function CcAccess() {
  const { t } = useTranslation();
  return (
    <>
      <SectionLabel>{t('cc.kicker')}</SectionLabel>
      <SystemPanel $interactive={false}>
      <Lead>
        <Text>{t('cc.text')}</Text>
        <Note>{t('cc.note')}</Note>
      </Lead>
      <Actions>
        <SystemButton variant="primary" href={t('cc.casesUrl')}>{t('cc.cases')}</SystemButton>
        <SystemButton variant="secondary" href={t('cc.monthlyUrl')}>{t('cc.monthly')}</SystemButton>
        <SystemButton variant="secondary" href={t('cc.talkUrl')}>{t('cc.talk')}</SystemButton>
      </Actions>
      </SystemPanel>
    </>
  );
}
