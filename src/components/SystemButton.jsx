import styled, { css } from 'styled-components';
import { Link } from 'react-router-dom';

import { sys } from '../styles/systemTokens';

const baseSystem = css`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  padding: 0.85rem 1.6rem;
  min-height: 48px;
  font-family: 'JetBrains Mono', 'Fira Code', monospace;
  font-size: 0.875rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  text-decoration: none;
  cursor: pointer;
  overflow: hidden;
  border: 1px solid ${sys.color.cyan};
  /* beveled top-left + bottom-right corners — the System window cut */
  clip-path: polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px);
  transition: transform ${sys.motion.feedback} ${sys.motion.ease}, color ${sys.motion.feedback} ease;

  ${props => props.$variant === 'primary' && css`
    color: #001018;
    background: linear-gradient(135deg, ${sys.color.cyan} 0%, #0ea5e9 100%);
    box-shadow: 0 0 18px rgba(56, 189, 248, 0.45), inset 0 0 12px rgba(255, 255, 255, 0.15);
    &:hover {
      box-shadow: 0 0 26px rgba(56, 189, 248, 0.75), inset 0 0 14px rgba(255, 255, 255, 0.25);
    }
  `}

  ${props => props.$variant !== 'primary' && css`
    color: ${sys.color.cyanBright};
    background: rgba(8, 14, 28, 0.72);
    box-shadow: 0 0 14px rgba(56, 189, 248, 0.22), inset 0 0 10px rgba(56, 189, 248, 0.08);
    &:hover {
      color: ${sys.color.text};
      box-shadow: 0 0 22px rgba(56, 189, 248, 0.5), inset 0 0 14px rgba(56, 189, 248, 0.18);
    }
  `}

  &:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: -5px;
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  .marker {
    display: inline-block;
    font-size: 0.75rem;
    transition: transform ${sys.motion.feedback} ${sys.motion.ease};
  }

  @media (prefers-reduced-motion: no-preference) {
    &:focus-visible .marker { transform: translateX(3px); }
    &:active { transform: translateY(1px); }
  }

  @media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
    &:hover .marker { transform: translateX(3px); }
  }

  @media (prefers-reduced-motion: reduce) {
    &, .marker { transition: none; }
  }
`;

const SystemLink = styled(Link)`${baseSystem}`;
const SystemAnchor = styled.a`${baseSystem}`;
const SystemNative = styled.button`${baseSystem}`;

const SystemButton = ({ variant = 'primary', to, href, children, ...props }) => {
  const Component = to ? SystemLink : href ? SystemAnchor : SystemNative;
  return (
    <Component $variant={variant} to={to} href={href} {...props}>
      <span className="marker" aria-hidden="true">▸</span>
      <span>{children}</span>
    </Component>
  );
};

export default SystemButton;
