import styled, { css } from 'styled-components';
import SystemButton from './SystemButton';
import { sys } from '../styles/systemTokens';

// ── Solo Leveling "System" palette ──────────────────────────────
const SYS = {
  bg: 'rgba(4, 45, 33, 0.72)',
  cyan: '#91d2a8',
  cyanBright: '#bdedac',
  cyanDeep: '#65b594',
  amber: '#bdedac',
  shadow: '#6D5DD3',
  text: '#fbfff8',
  muted: '#c0d7ca',
};

export const getProjectAnimationType = (project) => {
  const title = (project.title || '').toLowerCase();
  if (title.includes('studio') || title.includes('link')) return 'studio';
  if (title.includes('dance') || title.includes('vayla')) return 'dance';
  if (title.includes('parcel') || title.includes('logistics') || title.includes('litebox') || title.includes('cargo')) return 'logistics';
  if (title.includes('finance') || title.includes('progreso') || title.includes('money')) return 'finance';
  return 'default';
};

export const getProjectLevel = (project) => {
  const title = (project.title || '').toLowerCase();
  let hash = 0;
  for (let i = 0; i < title.length; i++) {
    hash = ((hash << 5) - hash) + title.charCodeAt(i);
    hash = hash & hash;
  }
  const year = parseInt(project.date) || 2024;
  const baseLevel = year === 2025 ? 15 : 10;
  const statusBonus = project.status === 'production' ? 5 : 0;
  const uniqueOffset = Math.abs(hash) % 8;
  return baseLevel + statusBonus + uniqueOffset;
};

export const getProjectXP = (project) => {
  const year = parseInt(project.date) || 2024;
  const yearProgress = year === 2025 ? 75 : 90;
  const statusBonus = project.status === 'production' ? 15 : 5;
  return Math.min(100, yearProgress + statusBonus);
};

const BEVEL = '14px';

const Card = styled.article`
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 2rem 1.9rem 1.8rem;
  background:
    linear-gradient(135deg, rgba(145, 210, 168, 0.06), transparent 42%),
    ${SYS.bg};
  backdrop-filter: blur(12px);
  border: 1px solid rgba(145, 210, 168, 0.32);
  /* System window cut */
  clip-path: polygon(${BEVEL} 0, 100% 0, 100% calc(100% - ${BEVEL}), calc(100% - ${BEVEL}) 100%, 0 100%, 0 ${BEVEL});
  box-shadow:
    0 0 0 1px rgba(145, 210, 168, 0.05),
    0 18px 40px rgba(2, 6, 16, 0.55),
    inset 0 0 22px rgba(145, 210, 168, 0.05);
  transition:
    transform ${sys.motion.feedback} ${sys.motion.ease},
    border-color ${sys.motion.feedback} ease;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: ${BEVEL};
    right: 0;
    height: 2px;
    background: ${sys.color.cyan};
    transform: scaleX(0.14);
    transform-origin: left;
    transition: transform ${sys.motion.feedback} ${sys.motion.ease};
  }

  &:focus-within {
    border-color: ${sys.color.cyan};
    &::before { transform: scaleX(1); }
  }

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      border-color: ${sys.color.cyan};
      &::before { transform: scaleX(1); }
    }
  }

  @media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
    &:hover { transform: translateY(-3px); }
  }

  @media (prefers-reduced-motion: reduce) {
    &, &::before { transition: none; }
  }

  @media (max-width: 768px) {
    padding: 1.6rem 1.4rem 1.5rem;
  }
`;

const CornerTag = styled.span`
  position: absolute;
  top: 0.85rem;
  right: 1.1rem;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: ${SYS.cyanBright};
  text-shadow: 0 0 10px rgba(145, 210, 168, 0.55);
`;

const HeaderRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  margin-bottom: 1.1rem;
`;

export const StatusBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.3rem 0.7rem;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  clip-path: polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px);

  &::before {
    content: '';
    width: 6px;
    height: 6px;
    border-radius: 50%;
  }

  ${props => props.$status === 'production' && css`
    color: #03121b;
    background: linear-gradient(135deg, ${SYS.cyan}, ${SYS.cyanDeep});
    box-shadow: 0 0 14px rgba(145, 210, 168, 0.45);
    &::before { background: #03121b; box-shadow: 0 0 6px rgba(3, 18, 27, 0.6); }
  `}

  ${props => props.$status !== 'production' && css`
    color: ${SYS.amber};
    background: rgba(145, 210, 168, 0.1);
    border: 1px solid rgba(145, 210, 168, 0.45);
    &::before { background: ${SYS.amber}; box-shadow: 0 0 8px rgba(145, 210, 168, 0.7); }
  `}
`;

const Category = styled.span`
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: ${SYS.muted};
`;

const Title = styled.h3`
  font-family: 'Archivo', sans-serif;
  font-size: 1.5rem;
  font-weight: 600;
  line-height: 1.2;
  color: ${SYS.text};
  margin: 0 0 0.85rem;

  @media (max-width: 768px) { font-size: 1.3rem; }
`;

const Excerpt = styled.p`
  color: ${SYS.muted};
  line-height: 1.65;
  font-size: 1rem;
  margin: 0 0 1.5rem;
  flex: 1;
  word-wrap: break-word;
  overflow-wrap: break-word;

  @media (max-width: 768px) { font-size: 1rem; line-height: 1.55; }
`;

const Meta = styled.div`
  display: flex;
  align-items: center;
  gap: 0.55rem;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.75rem;
  letter-spacing: 0.1em;
  color: ${SYS.muted};
  margin-bottom: 1.1rem;

  .dot { color: ${SYS.cyan}; }
`;

const ButtonWrapper = styled.div`
  width: 100%;
  a { display: flex; width: 100%; }
`;

const PrivateTag = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.75rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${SYS.muted};
  padding: 0.6rem 0;
`;

const ProjectCard = ({
  id,
  title,
  excerpt,
  date,
  url,
  status,
  category,
  buttonText = 'View Project',
  statusLabel
}) => {
  const level = getProjectLevel({ title, date, status });

  return (
    <Card id={id}>
      <CornerTag>LV.{level}</CornerTag>
      <HeaderRow>
        <StatusBadge $status={status}>
          {statusLabel || (status === 'production' ? 'In Production' : 'MVP')}
        </StatusBadge>
        <Category>{category}</Category>
      </HeaderRow>
      <Title>{title}</Title>
      <Excerpt>{excerpt}</Excerpt>
      <Meta>
        <span className="dot">▸</span>
        <span>{date}</span>
      </Meta>
      <ButtonWrapper>
        {url ? (
          <SystemButton href={url} target="_blank" rel="noopener noreferrer" variant="secondary">
            {buttonText}
          </SystemButton>
        ) : status !== 'development' ? (
          <PrivateTag>● Private engagement</PrivateTag>
        ) : null}
      </ButtonWrapper>
    </Card>
  );
};

export default ProjectCard;
