import { useMemo } from 'react';
import styled from 'styled-components';
import {
  PageContainer,
  PageHeader,
  PageTitle,
  ContentWrapper,
  PageDescription
} from '../components/PageComponents';
import {
  StaticSectionTitle
} from '../styles/designSystem';
import { FaGlobe, FaCode, FaRocket, FaBox, FaDollarSign, FaTools, FaClock } from 'react-icons/fa';
import { useLanguage } from '../contexts/LanguageContext';
import { useTranslation } from '../hooks/useTranslation';
import { getProjectsData } from '../data/projectsTranslations';
import ProjectCard from '../components/ProjectCard';
import PageHead from '../components/PageHead';
import { SystemPanel } from '../components/system';
import { sys } from '../styles/systemTokens';

const ProjectPageContainer = styled(PageContainer)`
  animation: none;
`;

const Intro = styled(PageHeader)`
  && { background: none; box-shadow: none; border: none; margin: 0; padding: 1.5rem .5rem; }
  &&::before { display: none; }
`;

const ProjectLinks = styled.nav`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0 1.4rem;
  a { color: var(--flash); min-height: 44px; display: inline-flex; align-items: center; text-decoration: underline; text-underline-offset: 4px; }
`;

const ProjectPageTitle = styled(PageTitle)`
  animation: none;
  background: none;
  color: ${sys.color.text};
  -webkit-text-fill-color: currentColor;
`;

const RecentProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  margin-bottom: 3rem;
  
  @media (min-width: 640px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 2rem;
  }
  
  @media (min-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
    gap: 2.5rem;
  }
  
  @media (max-width: 768px) {
    gap: 1.5rem;
    margin-bottom: 2rem;
  }
  
  @media (max-width: 480px) {
    gap: 1rem;
  }
`;

const HackathonProjectsSection = styled.section`
  margin-top: 3rem;
  
  @media (max-width: 768px) {
    margin-top: 2rem;
  }
`;

const HackathonGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
  margin: 2rem 0;
  
  @media (min-width: 640px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.25rem;
  }
  
  @media (min-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
    gap: 1.25rem;
  }
`;

const HackathonPanel = styled(SystemPanel)`
  &:focus-within, &:hover { border-color: ${sys.color.cyan}; }
`;

const HackathonCardIcon = styled.div`
  font-size: 1.65rem;
  color: ${sys.color.cyan};
  margin-bottom: 0.7rem;
  filter: drop-shadow(0 0 8px rgba(56, 189, 248, 0.5));
`;

const HackathonCardTitle = styled.h4`
  font-family: ${sys.font.heading};
  font-size: 1.05rem;
  font-weight: 600;
  color: ${sys.color.text};
  margin: 0 0 0.45rem;
`;

const HackathonCardDescription = styled.p`
  font-size: 1rem;
  line-height: 1.55;
  color: ${sys.color.muted};
  margin: 0;
  flex: 1;
`;

const ProjectLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 1rem;
  font-family: ${sys.font.mono};
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${sys.color.cyanBright};
  text-decoration: none;
  transition: color 0.25s ease, text-shadow 0.25s ease;

  &:hover {
    color: #fff;
    text-shadow: 0 0 10px rgba(56, 189, 248, 0.7);
  }

  svg { filter: drop-shadow(0 0 5px rgba(56, 189, 248, 0.6)); }
`;

const ProjectsPage = () => {
  const { language } = useLanguage();
  const { t } = useTranslation();

  const mainProjects = useMemo(() => [
    {
      id: 'studio-link',
      title: 'Studio Link',
      excerpt: language === 'es' ? 'Diseñé los flujos de inscripción, cobro y asistencia para que una academia pueda seguir el recorrido de cada alumno.' : 'I designed enrollment, billing and attendance workflows so studios can follow each student’s progress.',
      date: '2023',
      url: 'https://studiolink.online/',
      status: 'production',
      category: language === 'es' ? 'Producto' : 'Product',
      gradient: 'linear-gradient(135deg, rgba(56, 189, 248, 0.3), rgba(116, 185, 255, 0.2))'
    },
    {
      id: 'contreras-code',
      title: 'Contreras Code',
      excerpt: language === 'es' ? 'En Contreras Code desarrollamos software a la medida y acompañamos al equipo que lo usa en su operación diaria.' : 'At Contreras Code we build custom software and support the teams that use it every day.',
      date: '2025',
      url: 'https://www.contrerascode.com/',
      status: 'production',
      category: language === 'es' ? 'Servicios' : 'Services',
      gradient: 'linear-gradient(135deg, rgba(31, 75, 255, 0.3), rgba(56, 189, 248, 0.2))'
    },
    {
      id: 'vayla-dance',
      title: 'Vayla Dance',
      excerpt: language === 'es' ? 'Construí un sistema de jueceo de coreografías que aplica el reglamento de cada competencia y calcula el podio por categoría.' : 'I built a choreography scoring system that applies each competition’s rules and calculates results by category.',
      date: '2022',
      url: 'https://www.vayla.dance/',
      status: 'production',
      category: language === 'es' ? 'Producto' : 'Product',
      gradient: 'linear-gradient(135deg, rgba(56, 189, 248, 0.3), rgba(14, 165, 233, 0.2))'
    },
    {
      id: 'dance-leveling',
      title: 'Dance Leveling',
      excerpt: language === 'es' ? 'Desarrollé el flujo de rondas, evaluación y resultados en vivo para competencias de improvisación Jack & Jill.' : 'I built the rounds, scoring and live results workflow for Jack & Jill improvisation competitions.',
      date: '2026',
      url: 'https://www.contrerascode.com/casos/dance-leveling',
      status: 'production',
      category: language === 'es' ? 'Producto' : 'Product'
    },
    {
      id: 'cargo-control',
      title: 'Cargo Control',
      excerpt: t('home.recent.cargoControl.excerpt'),
      date: '2026',
      url: '',
      status: 'production',
      category: t('common.status.project'),
      gradient: 'linear-gradient(135deg, rgba(56, 189, 248, 0.3), rgba(14, 165, 233, 0.2))'
    },
    {
      id: 'lite-track',
      title: 'Lite Track',
      excerpt: language === 'es' ? 'Diseñé un receptor GPS en Go para GT06 y VL103. El plan de migración incluyó pruebas de respaldo y restauración.' : 'I designed a GPS receiver in Go for GT06 and VL103. The migration plan included backup and restore tests.',
      date: '2026',
      status: 'development',
      category: language === 'es' ? 'Alianza' : 'Partnership'
    },
    {
      id: 'litebox-parcel',
      title: 'Litebox Parcel',
      excerpt: language === 'es' ? 'Trabajé en la arquitectura de un sistema que conecta la recepción de paquetes en Estados Unidos con el seguimiento de la entrega en México.' : 'I worked on a system that connects package intake in the US with delivery tracking in Mexico.',
      date: '2025',
      url: 'https://www.liteboxparcel.com/',
      status: 'production',
      category: language === 'es' ? 'Alianza' : 'Partnership',
      gradient: 'linear-gradient(135deg, rgba(56, 189, 248, 0.3), rgba(14, 165, 233, 0.2))'
    },
    {
      id: 'chronodev',
      title: 'ChronoDev',
      excerpt: t('home.recent.chronoDev.excerpt'),
      date: '2025',
      url: 'https://v0-chrono-dev-dashboard.vercel.app/',
      status: 'production',
      category: t('common.status.project'),
      gradient: 'linear-gradient(135deg, rgba(100, 116, 139, 0.3), rgba(71, 85, 105, 0.2))'
    },
    {
      id: 'encontreras',
      title: 'Encontreras',
      excerpt: t('home.recent.encontreras.excerpt'),
      date: '2025',
      url: 'https://github.com/fercreek/encontreras',
      status: 'production',
      category: t('common.status.project'),
      gradient: 'linear-gradient(135deg, rgba(56, 189, 248, 0.3), rgba(14, 165, 233, 0.2))'
    },
    {
      id: 'progreso',
      title: 'Progreso Personal Finance',
      excerpt: t('home.recent.progreso.excerpt'),
      date: '2025',
      url: 'https://v0-progreso-personal-finance-ui.vercel.app/',
      status: 'mvp',
      category: t('common.status.project'),
      gradient: 'linear-gradient(135deg, rgba(56, 189, 248, 0.3), rgba(116, 185, 255, 0.2))'
    },
    {
      id: 'sin-bronca',
      title: 'Sin Bronca',
      excerpt: t('home.recent.sinBronca.excerpt'),
      date: '2025',
      url: 'https://sin-bronca.vercel.app/',
      status: 'mvp',
      category: t('common.status.project'),
      gradient: 'linear-gradient(135deg, rgba(116, 185, 255, 0.3), rgba(56, 189, 248, 0.2))'
    }
  ], [t, language]);

  const hackathonProjects = useMemo(() => {
    const projectsData = getProjectsData(language);
    const lines = projectsData.split('\n').filter(line => line.trim());
    const parsedProjects = [];
    let currentSection = null;
    let currentProject = null;
    
    lines.forEach(line => {
      const trimmedLine = line.trim();
      
      if (trimmedLine.startsWith('## ')) {
        const sectionTitle = trimmedLine.replace('## ', '').trim();
        if (sectionTitle.toLowerCase().includes('hackathon')) {
          currentSection = 'hackathon';
        } else {
          currentSection = null;
        }
        currentProject = null;
      } else if (trimmedLine.startsWith('### ') && currentSection === 'hackathon') {
        if (currentProject) {
          parsedProjects.push(currentProject);
        }
        currentProject = {
          title: trimmedLine.replace('### ', '').trim(),
          description: '',
          url: '',
          type: 'hackathon'
        };
      } else if (currentProject && currentSection === 'hackathon') {
        if (trimmedLine && !trimmedLine.startsWith('Experimental') && !trimmedLine.startsWith('Aplicación')) {
          if (currentProject.description) {
            currentProject.description += ' ' + trimmedLine;
          } else {
            currentProject.description = trimmedLine;
          }
        }
      }
    });
    
    if (currentProject) {
      parsedProjects.push(currentProject);
    }
    
    return parsedProjects;
  }, [language]);

  const getProjectIcon = (title) => {
    const lowerTitle = title.toLowerCase();
    if (lowerTitle.includes('studio') || lowerTitle.includes('link')) return <FaCode />;
    if (lowerTitle.includes('dance') || lowerTitle.includes('vayla')) return <FaRocket />;
    if (lowerTitle.includes('cargo') || lowerTitle.includes('parcel') || lowerTitle.includes('litebox')) return <FaBox />;
    if (lowerTitle.includes('contreras')) return <FaCode />;
    if (lowerTitle.includes('finance') || lowerTitle.includes('progreso')) return <FaDollarSign />;
    if (lowerTitle.includes('chronodev')) return <FaClock />;
    if (lowerTitle.includes('bronca')) return <FaTools />;
    return <FaGlobe />;
  };

  return (
    <ProjectPageContainer>
      <PageHead title={t('projects.title')} description={t('projects.description')} />
      <Intro>
        <ProjectPageTitle>{t('projects.title')}</ProjectPageTitle>
        <PageDescription>
          {t('projects.description')}
        </PageDescription>
        <ProjectLinks aria-label={language === 'es' ? 'Trayectoria' : 'Experience'}>
          <a href={'https://www.contrerascode.com/' + (language === 'es' ? 'trayectoria' : 'en/track-record')}>{language === 'es' ? 'Ver casos de ingeniería' : 'Explore engineering work'} ↗</a>
          <a href={'https://blog.fercontreras.com/' + (language === 'es' ? '' : 'en/') + 'posts/del-primer-commit-al-dia-de-competencia/'}>{language === 'es' ? 'Cómo empecé a construirlos' : 'How I started building them'} ↗</a>
        </ProjectLinks>
      </Intro>
      
      <ContentWrapper>
        <StaticSectionTitle>{t('projects.mainProjects') || 'Main Projects'}</StaticSectionTitle>
        <RecentProjectsGrid>
          {mainProjects.map((project) => (
            <ProjectCard
              key={project.id}
              id={project.id}
              title={project.title}
              excerpt={project.excerpt}
              date={project.date}
              url={project.url}
              status={project.status}
              category={project.category}
              buttonText={t('common.buttons.viewProject')}
              statusLabel={project.id === 'lite-track' ? (language === 'es' ? 'Flotillas' : 'Fleets') : t(`common.status.${project.status === 'production' ? 'inProduction' : project.status}`)}
            />
          ))}
        </RecentProjectsGrid>

        {hackathonProjects.length > 0 && (
          <HackathonProjectsSection>
            <StaticSectionTitle>{t('projects.hackathonProjects') || 'Hackathon Projects'}</StaticSectionTitle>
            <HackathonGrid>
              {hackathonProjects.map((project) => (
                <HackathonPanel key={project.title} $compact $reduced $interactive={false}>
                  <HackathonCardIcon>{getProjectIcon(project.title)}</HackathonCardIcon>
                  <HackathonCardTitle>{project.title}</HackathonCardTitle>
                  <HackathonCardDescription>{project.description}</HackathonCardDescription>
                  {project.url && (
                    <ProjectLink
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${project.title}`}
                    >
                      <FaGlobe />
                      {t('common.buttons.viewProject')}
                    </ProjectLink>
                  )}
                </HackathonPanel>
              ))}
            </HackathonGrid>
          </HackathonProjectsSection>
        )}
      </ContentWrapper>
    </ProjectPageContainer>
  );
};

export default ProjectsPage;
