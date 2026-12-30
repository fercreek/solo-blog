import styled, { keyframes } from 'styled-components';
import { soloLevelingTheme } from '../styles/soloLevelingTheme';
import { sys } from '../styles/systemTokens';
import { parseMarkdownContent, processMarkdownText } from '../utils/contentParser';

// Animaciones reutilizables
export const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

export const shimmer = keyframes`
  0% {
    background-position: -200px 0;
  }
  100% {
    background-position: calc(200px + 100%) 0;
  }
`;

// Contenedor principal de página
export const PageContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1rem;
  overflow-x: clip;
  animation: ${fadeInUp} 0.8s ease-out;

  @media (max-width: 480px) {
    padding: 1.5rem 0.5rem;
  }
`;

// Header de página con efectos visuales
export const PageHeader = styled.header`
  text-align: center;
  margin-bottom: 3rem;
  padding: 3rem 2rem;
  background: ${soloLevelingTheme.colors.gradients.secondary};
  border-radius: ${soloLevelingTheme.borderRadius.xl};
  border: 1px solid ${soloLevelingTheme.colors.border.primary};
  box-shadow: ${soloLevelingTheme.shadows.purple};
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: radial-gradient(circle at center, rgba(56, 189, 248, 0.1) 0%, transparent 70%);
    pointer-events: none;
  }

  @media (max-width: 480px) {
    padding: 2rem 1rem;
  }
`;

// Título de página con efectos de texto
export const PageTitle = styled.h1`
  font-size: clamp(2rem, 6vw, 3.5rem);
  margin-bottom: 1rem;
  color: ${soloLevelingTheme.colors.text.primary};
  font-family: ${soloLevelingTheme.typography.fontFamily.heading};
  font-weight: ${soloLevelingTheme.typography.fontWeight.bold};
  background: linear-gradient(
    90deg,
    ${soloLevelingTheme.colors.accent.orange} 0%,
    ${soloLevelingTheme.colors.accent.gold} 50%,
    ${soloLevelingTheme.colors.accent.orange} 100%
  );
  background-size: 200px 100%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: ${shimmer} 3s ease-in-out infinite;
  text-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
  position: relative;
  z-index: 1;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -15px;
    left: 50%;
    transform: translateX(-50%);
    width: 150px;
    height: 4px;
    background: linear-gradient(
      90deg,
      ${soloLevelingTheme.colors.accent.orange},
      ${soloLevelingTheme.colors.accent.gold}
    );
    border-radius: 2px;
  }
`;

// Contenedor de contenido con bordes decorativos
export const ContentWrapper = styled.div`
  background: ${soloLevelingTheme.colors.gradients.secondary};
  border: 1px solid ${soloLevelingTheme.colors.border.primary};
  border-radius: ${soloLevelingTheme.borderRadius.lg};
  padding: 2rem;
  box-shadow: ${soloLevelingTheme.shadows.purple};
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(
      90deg,
      ${soloLevelingTheme.colors.accent.orange},
      ${soloLevelingTheme.colors.accent.gold},
      ${soloLevelingTheme.colors.accent.orange}
    );
    border-radius: ${soloLevelingTheme.borderRadius.lg} ${soloLevelingTheme.borderRadius.lg} 0 0;
  }
  
  @media (max-width: 768px) {
    padding: 1.5rem;
  }

  @media (max-width: 480px) {
    padding: 1.25rem 0.75rem;
  }
`;

// One layout for every inner page: PageHeader, then ContentWrapper with BadgeRow, SectionLabel and CardGrid.
export const BadgeRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
  margin: 0 auto 2.5rem;
`;

export const SectionLabel = styled.h2`
  font-family: ${sys.font.mono};
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: ${sys.color.cyanBright};
  margin: 3rem 0 1.25rem;

  &:first-child { margin-top: 0.5rem; }
`;

// Sits on the same row as its label on wide screens.
export const SectionHead = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.5rem 2rem;
  margin: 3rem 0 1.25rem;

  h2, p { margin: 0; }
`;

export const SectionNote = styled.p`
  margin: 0;
  font-size: 1rem;
  line-height: 1.55;
  color: ${sys.color.muted};
`;

// Cards stretch to fill the last row, so no row ends with a gap on the right.
export const CardGrid = styled.div`
  --cols: 1;
  --gap: 1.25rem;
  display: flex;
  flex-wrap: wrap;
  gap: var(--gap);
  margin: 0;
  padding: 0;
  list-style: none;

  > * {
    flex: 1 1 calc((100% - (var(--cols) - 1) * var(--gap)) / var(--cols) - 1px);
    min-width: 0;
    box-sizing: border-box;
  }

  @media (min-width: 640px) { --cols: 2; }
  @media (min-width: 1024px) { --cols: ${props => props.$cols || 4}; }
`;

// Contenedor de grid para tarjetas
export const GridContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

// Tarjeta base reutilizable
export const Card = styled.div`
  background: ${soloLevelingTheme.colors.gradients.secondary};
  border: 1px solid ${soloLevelingTheme.colors.border.primary};
  border-radius: ${soloLevelingTheme.borderRadius.lg};
  padding: 1.5rem;
  box-shadow: ${soloLevelingTheme.shadows.purple};
  transition: ${soloLevelingTheme.animations.transition.fast};
  position: relative;
  overflow: hidden;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: ${soloLevelingTheme.shadows.gold};
  }
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(
      90deg,
      ${soloLevelingTheme.colors.accent.orange},
      ${soloLevelingTheme.colors.accent.gold}
    );
    border-radius: ${soloLevelingTheme.borderRadius.lg} ${soloLevelingTheme.borderRadius.lg} 0 0;
  }
`;

// Componentes para renderizar contenido markdown
const MarkdownH1 = styled.h1`
  font-size: clamp(1.8rem, 5vw, 2.5rem);
  margin-bottom: 1.5rem;
  color: ${soloLevelingTheme.colors.text.primary};
  font-family: ${soloLevelingTheme.typography.fontFamily.heading};
  font-weight: ${soloLevelingTheme.typography.fontWeight.bold};
  background: linear-gradient(
    90deg,
    ${soloLevelingTheme.colors.accent.orange},
    ${soloLevelingTheme.colors.accent.gold}
  );
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -8px;
    left: 0;
    width: 100px;
    height: 3px;
    background: linear-gradient(
      90deg,
      ${soloLevelingTheme.colors.accent.orange},
      ${soloLevelingTheme.colors.accent.gold}
    );
    border-radius: 2px;
  }
`;

const MarkdownH2 = styled.h2`
  font-size: clamp(1.4rem, 4vw, 2rem);
  margin: 2rem 0 1rem 0;
  color: ${soloLevelingTheme.colors.text.primary};
  font-family: ${soloLevelingTheme.typography.fontFamily.heading};
  font-weight: ${soloLevelingTheme.typography.fontWeight.semibold};
  background: linear-gradient(
    90deg,
    ${soloLevelingTheme.colors.accent.orange},
    ${soloLevelingTheme.colors.accent.gold}
  );
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -5px;
    left: 0;
    width: 60px;
    height: 2px;
    background: linear-gradient(
      90deg,
      ${soloLevelingTheme.colors.accent.orange},
      ${soloLevelingTheme.colors.accent.gold}
    );
    border-radius: 1px;
  }
`;

const MarkdownH3 = styled.h3`
  font-size: clamp(1.2rem, 3vw, 1.5rem);
  margin: 1.5rem 0 0.75rem 0;
  color: ${soloLevelingTheme.colors.accent.gold};
  font-family: ${soloLevelingTheme.typography.fontFamily.heading};
  font-weight: ${soloLevelingTheme.typography.fontWeight.medium};
`;

const MarkdownParagraph = styled.p`
  font-size: 1rem;
  line-height: 1.7;
  color: ${soloLevelingTheme.colors.text.primary};
  margin-bottom: 1.5rem;
  
  strong {
    font-weight: ${soloLevelingTheme.typography.fontWeight.bold};
    color: ${soloLevelingTheme.colors.accent.gold};
    text-shadow: 0 0 4px rgba(56, 189, 248, 0.2);
  }
  
  em {
    color: ${soloLevelingTheme.colors.text.secondary};
    font-style: italic;
  }
  
  a {
    color: ${soloLevelingTheme.colors.accent.orange};
    text-decoration: none;
    font-weight: ${soloLevelingTheme.typography.fontWeight.medium};
    transition: all ${soloLevelingTheme.animations.transition.fast};
    
    &:hover {
      color: ${soloLevelingTheme.colors.accent.gold};
      text-shadow: 0 0 8px rgba(56, 189, 248, 0.5);
      text-decoration: underline;
    }
  }
  
  code {
    background: ${soloLevelingTheme.colors.secondary};
    color: ${soloLevelingTheme.colors.accent.gold};
    padding: 0.2rem 0.4rem;
    border-radius: ${soloLevelingTheme.borderRadius.sm};
    font-family: 'Courier New', monospace;
    font-size: 0.9rem;
  }
`;

const MarkdownListItem = styled.li`
  font-size: 1rem;
  line-height: 1.6;
  color: ${soloLevelingTheme.colors.text.primary};
  margin-bottom: 0.5rem;
  padding-left: 1rem;
  position: relative;
  
  &::before {
    content: '▸';
    position: absolute;
    left: 0;
    color: ${soloLevelingTheme.colors.accent.gold};
    font-weight: bold;
  }
  
  strong {
    font-weight: ${soloLevelingTheme.typography.fontWeight.bold};
    color: ${soloLevelingTheme.colors.accent.gold};
  }
  
  a {
    color: ${soloLevelingTheme.colors.accent.orange};
    text-decoration: none;
    transition: all ${soloLevelingTheme.animations.transition.fast};
    
    &:hover {
      color: ${soloLevelingTheme.colors.accent.gold};
      text-decoration: underline;
    }
  }
`;

const MarkdownList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 1rem 0;
`;

// Descripción de página reutilizable
export const PageDescription = styled.p`
  text-align: center;
  color: ${soloLevelingTheme.colors.text.secondary};
  font-size: clamp(1rem, 2.5vw, 1.2rem);
  margin-top: 2rem;
  line-height: 1.6;
  position: relative;
  z-index: 1;
  
  a {
    color: ${soloLevelingTheme.colors.accent.orange};
    font-weight: ${soloLevelingTheme.typography.fontWeight.medium};
    transition: all ${soloLevelingTheme.animations.transition.fast};
    text-decoration: none;
    
    &:hover {
      color: ${soloLevelingTheme.colors.accent.gold};
      text-shadow: 0 0 8px rgba(56, 189, 248, 0.5);
      text-decoration: underline;
    }
  }
`;

// Componente para renderizar contenido markdown parseado
export const ParsedMarkdownContent = ({ content }) => {
  const elements = parseMarkdownContent(content);
  
  return (
    <div>
      {elements.map((element, index) => {
        switch (element.type) {
          case 'h1':
            return (
              <MarkdownH1 key={index}>
                {element.content}
              </MarkdownH1>
            );
          case 'h2':
            return (
              <MarkdownH2 key={index}>
                {element.content}
              </MarkdownH2>
            );
          case 'h3':
            return (
              <MarkdownH3 key={index}>
                {element.content}
              </MarkdownH3>
            );
          case 'paragraph':
            return (
              <MarkdownParagraph 
                key={index}
                dangerouslySetInnerHTML={{ 
                  __html: processMarkdownText(element.content) 
                }}
              />
            );
          case 'listItem':
            return (
              <MarkdownList key={index}>
                <MarkdownListItem
                  dangerouslySetInnerHTML={{ 
                    __html: processMarkdownText(element.content) 
                  }}
                />
              </MarkdownList>
            );
          default:
            return null;
        }
      })}
    </div>
  );
};