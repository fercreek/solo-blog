import { useState } from 'react';
import { Page, PillLink, Row, Rows, Section } from '../components/Page';
import { useTranslation } from '../hooks/useTranslation';

const EMAIL = 'fercreek@gmail.com';
const CHANNELS = [
  ['phone', '+52 1 811 765 5605', 'tel:+528117655605'],
  ['github', 'github.com/fercreek', 'https://github.com/fercreek'],
  ['linkedin', 'linkedin.com/in/fercreek', 'https://linkedin.com/in/fercreek'],
  ['location', 'Monterrey, Nuevo León, México', 'https://www.google.com/maps/search/?api=1&query=Monterrey+Nuevo+Leon+Mexico'],
];

const ContactPage = () => {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.open(`mailto:${EMAIL}`);
    }
  };

  return (
    <Page
      title={t('contact.title')}
      description={t('contact.description')}
      lead={t('contact.description')}
      facts={[t('contact.ctaReply')]}
      actions={<PillLink primary href={`mailto:${EMAIL}?subject=${encodeURIComponent('Operations Audit — 15 min')}`}>{t('contact.ctaAudit')}</PillLink>}
    >
      <Section id="channels" title={t('contact.channels')}>
        <Rows>
          <Row title={EMAIL} meta={t('contact.email')} action={t(copied ? 'contact.copied' : 'contact.copyEmail')} onClick={copyEmail} />
          {CHANNELS.map(([id, value, href]) => <Row key={id} title={value} href={href} meta={t(`contact.${id}`)} action={t('contact.openLink')} />)}
        </Rows>
      </Section>
    </Page>
  );
};

export default ContactPage;
