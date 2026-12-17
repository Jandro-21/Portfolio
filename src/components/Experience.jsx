import GradientText from './GradientText';
import BorderGlow from './BorderGlow';
import skills from '../data/skills';
import { useLanguage } from '../i18n/LanguageContext';

const CATEGORIES = [
  { key: 'frontend' },
  { key: 'backend' },
  { key: 'mobile' },
  { key: 'tools' },
];

const SECTION_CLASSES = 'py-24 px-4 bg-neutral-800/30';
const CONTAINER_CLASSES = 'max-w-6xl mx-auto';
const SUBTITLE_CLASSES = 'text-neutral-400 mb-8 max-w-lg';

export default function Skills() {
  const { t } = useLanguage();

  return (
    <section id="skills" className={SECTION_CLASSES} aria-labelledby="skills-title">
      <div className={CONTAINER_CLASSES}>
        <h2 id="skills-title" className="sr-only">
          {t('skills.title')}
        </h2>
        <GradientText
          colors={['#40ffaa', '#4079ff', '#40ffaa', '#4079ff', '#40ffaa']}
          animationSpeed={3}
          showBorder
          className="text-3xl font-bold mb-2"
          pauseOnHover
        >
          {t('skills.title')}
        </GradientText>
        <p className={SUBTITLE_CLASSES}>
          {t('skills.subtitle')}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES.map(({ key }) => {
            const items = skills[key];
            return (
              <BorderGlow
                key={key}
                edgeSensitivity={30}
                glowColor="40 80 80"
                borderRadius={12}
                glowRadius={40}
                glowIntensity={1.0}
                coneSpread={25}
                animated={false}
                colors={['#c084fc', '#f472b6', '#38bdf8']}
                fillOpacity={0.0}
                className="p-6 rounded-xl border border-neutral-800"
              >
                <h3 className="text-lg font-semibold mb-4 text-neutral-100">{t(`skills.categories.${key}`)}</h3>
                <div className="flex flex-wrap gap-2">
                  {items.map(skill => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 text-sm text-neutral-300 bg-neutral-700/50 rounded-lg transition-colors hover:bg-indigo-900/30 hover:text-indigo-400"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </BorderGlow>
            );
          })}
        </div>

        <p className="mt-8 text-center text-sm text-neutral-500">
          {t('skills.experienceTodo')}
        </p>
      </div>
    </section>
  );
}
