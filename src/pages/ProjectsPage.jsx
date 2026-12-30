import { useMemo } from 'react';
import { Card, Cards, Page, PillLink, Row, Rows, Section } from '../components/Page';
import { useLanguage } from '../contexts/LanguageContext';
import { useTranslation } from '../hooks/useTranslation';
import { getProjectsData } from '../data/projectsTranslations';

const ProjectsPage = () => {
  const { language } = useLanguage();
  const { t } = useTranslation();
  const es = language === 'es';

  const mainProjects = useMemo(() => [
    {
      id: 'studio-link',
      title: 'Studio Link',
      excerpt: language === 'es' ? 'Diseñé los flujos de inscripción, cobro y asistencia para que una academia pueda seguir el recorrido de cada alumno.' : 'I designed enrollment, billing and attendance workflows so studios can follow each student’s progress.',
      date: '2023',
      url: 'https://studiolink.online/',
      status: 'production',
      category: language === 'es' ? 'Producto' : 'Product'
    },
    {
      id: 'contreras-code',
      title: 'Contreras Code',
      excerpt: language === 'es' ? 'En Contreras Code desarrollamos software a la medida y acompañamos al equipo que lo usa en su operación diaria.' : 'At Contreras Code we build custom software and support the teams that use it every day.',
      date: '2025',
      url: 'https://www.contrerascode.com/',
      status: 'production',
      category: language === 'es' ? 'Servicios' : 'Services'
    },
    {
      id: 'vayla-dance',
      title: 'Vayla Dance',
      excerpt: language === 'es' ? 'Construí un sistema de jueceo de coreografías que aplica el reglamento de cada competencia y calcula el podio por categoría.' : 'I built a choreography scoring system that applies each competition’s rules and calculates results by category.',
      date: '2022',
      url: 'https://www.vayla.dance/',
      status: 'production',
      category: language === 'es' ? 'Producto' : 'Product'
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
      category: language === 'es' ? 'Alianza' : 'Partnership'
    },
    {
      id: 'chronodev',
      title: 'ChronoDev',
      excerpt: t('home.recent.chronoDev.excerpt'),
      date: '2025',
      url: 'https://v0-chrono-dev-dashboard.vercel.app/',
      status: 'production',
      category: t('common.status.project')
    },
    {
      id: 'sin-bronca',
      title: 'Sin Bronca',
      excerpt: t('home.recent.sinBronca.excerpt'),
      date: '2025',
      url: 'https://sin-bronca.vercel.app/',
      status: 'mvp',
      category: t('common.status.project')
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
        if (trimmedLine) {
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

  const status = ({ id, status }) => id === 'lite-track' ? (es ? 'Flotillas' : 'Fleets') : t(`common.status.${status === 'production' ? 'inProduction' : status}`);

  return (
    <Page
      title={t('projects.title')}
      description={t('projects.description')}
      lead={t('projects.description')}
      actions={<>
        <PillLink primary href={'https://www.contrerascode.com/' + (es ? 'trayectoria' : 'en/track-record')}>{es ? 'Ver casos de ingeniería' : 'Explore engineering work'}</PillLink>
        <PillLink href={'https://blog.fercontreras.com/' + (es ? '' : 'en/') + 'posts/del-primer-commit-al-dia-de-competencia/'}>{es ? 'Cómo empecé a construirlos' : 'How I started building them'}</PillLink>
      </>}
      index={[['main', t('projects.mainProjects')], ['hackathon', t('projects.hackathonProjects')]]}
    >
      <Section id="main" title={t('projects.mainProjects')}>
        <Rows>
          {mainProjects.map(project => (
            <Row key={project.id} id={project.id} title={project.title} text={project.excerpt} href={project.url}
              meta={`${project.category} · ${project.date}`} action={status(project)} />
          ))}
        </Rows>
      </Section>
      <Section id="hackathon" title={t('projects.hackathonProjects')} dark>
        <Cards cols={3}>
          {hackathonProjects.map(({ title, description }) => <Card key={title} title={title}><p>{description}</p></Card>)}
        </Cards>
      </Section>
    </Page>
  );
};

export default ProjectsPage;
