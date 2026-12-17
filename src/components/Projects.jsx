import GradientText from './GradientText';
import BorderGlow from './BorderGlow';
import projects from '../data/projects';
import { useLanguage } from '../i18n/LanguageContext';

const SECTION_CLASSES = 'py-24 px-4';
const CONTAINER_CLASSES = 'max-w-6xl mx-auto';
const SUBTITLE_CLASSES = 'text-neutral-400 mb-12 max-w-lg';
const GRID_CLASSES = 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6';

function GithubIcon() {
  return (
    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function DemoIcon() {
  return (
    <svg
      className="w-3.5 h-3.5"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
      />
    </svg>
  );
}

export default function Projects() {
  const { t } = useLanguage();

  return (
    <section id="projects" className={SECTION_CLASSES} aria-labelledby="projects-title">
      <div className={CONTAINER_CLASSES}>
        <h2 id="projects-title" className="sr-only">
          {t('projects.title')}
        </h2>
        <GradientText
          colors={['#40ffaa', '#4079ff', '#40ffaa', '#4079ff', '#40ffaa']}
          animationSpeed={3}
          showBorder
          className="text-3xl font-bold mb-2"
          pauseOnHover
        >
          {t('projects.title')}
        </GradientText>
        <p className={SUBTITLE_CLASSES}>
          {t('projects.subtitle')}
        </p>

        <div className={GRID_CLASSES}>
          {projects.map(project => (
            <BorderGlow
              key={project.id}
              edgeSensitivity={30}
              glowColor="40 80 80"
              borderRadius={12}
              glowRadius={40}
              glowIntensity={1.0}
              coneSpread={25}
              animated={false}
              colors={['#c084fc', '#f472b6', '#38bdf8']}
              fillOpacity={0.0}
              className="group p-6 rounded-xl border border-neutral-800 hover:border-indigo-500/50 hover:shadow-lg hover:shadow-indigo-500/5 transition-all duration-300"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs text-indigo-400 font-mono">
                  {String(project.id).padStart(2, '0')}
                </span>
                {project.status && (
                  <span className="px-2 py-0.5 text-xs font-medium text-amber-400 bg-amber-900/30 rounded">
                    {project.status}
                  </span>
                )}
              </div>

              <h3 className="text-lg font-semibold mb-2">
                <GradientText
                  colors={['#40ffaa', '#4079ff', '#40ffaa', '#4079ff', '#40ffaa']}
                  animationSpeed={3}
                  className="font-semibold"
                  pauseOnHover
                >
                  {project.title}
                </GradientText>
              </h3>

              <p className="text-sm text-neutral-400 leading-relaxed mb-4">{project.description}</p>

              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.techStack.map(tech => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 text-xs font-medium text-indigo-400 bg-indigo-900/30 rounded"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-3 pt-2 border-t border-neutral-800">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-neutral-500 hover:text-indigo-400 transition-colors flex items-center gap-1 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-neutral-900 rounded"
                >
                  <GithubIcon />
                  <span>{t('projects.github')} {project.title}</span>
                </a>
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-neutral-500 hover:text-indigo-400 transition-colors flex items-center gap-1 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-neutral-900 rounded"
                  >
                    <DemoIcon />
                    <span>{t('projects.demo')} {project.title}</span>
                  </a>
                )}
              </div>
            </BorderGlow>
          ))}
        </div>
      </div>
    </section>
  );
}
