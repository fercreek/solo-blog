import styled from 'styled-components';
import { useTranslation } from '../hooks/useTranslation';
import { SystemPanel, SystemButton, sys } from './system';

// Direct access to the Contreras Code cases and monthly support (copy already published on contrerascode.com).
const Wrap = styled(SystemPanel)`
  margin: 2.5rem auto 0;
  max-width: 880px;
  text-align: left;
`;

const Kicker = styled.p`
  margin: 0 0 0.5rem;
  font-family: ${sys.font.mono};
  font-size: 0.8125rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: ${sys.color.cyanBright};
`;

const Text = styled.p`
  margin: 0;
  max-width: 62ch;
  font-size: 1.0625rem;
  line-height: 1.7;
  color: ${sys.color.text};
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1.25rem;
`;

const Note = styled.p`
  margin: 0.9rem 0 0;
  font-size: 0.9375rem;
  color: ${sys.color.muted};
`;

export default function CcAccess() {
  const { t } = useTranslation();
  return (
    <Wrap $compact aria-labelledby="cc-access-title">
      <Kicker id="cc-access-title">{t('cc.kicker')}</Kicker>
      <Text>{t('cc.text')}</Text>
      <Actions>
        <SystemButton variant="primary" href={t('cc.casesUrl')}>{t('cc.cases')}</SystemButton>
        <SystemButton variant="secondary" href={t('cc.monthlyUrl')}>{t('cc.monthly')}</SystemButton>
        <SystemButton variant="secondary" href={t('cc.talkUrl')}>{t('cc.talk')}</SystemButton>
      </Actions>
      <Note>{t('cc.note')}</Note>
    </Wrap>
  );
}
