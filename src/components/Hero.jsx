import GradientText from './GradientText';
import { useLanguage } from '../i18n/LanguageContext';

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section
      className="min-h-screen flex items-center justify-center px-4 pt-16"
      aria-labelledby="hero-title"
    >
      <div className="max-w-3xl mx-auto text-center">
        <span className="inline-block px-3 py-1 text-xs font-medium text-indigo-400 bg-indigo-900/30 rounded-full mb-4">
          {t('hero.role')}
        </span>

        <h1
          id="hero-title"
          className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6"
        >
          <GradientText
            colors={['#40ffaa', '#4079ff', '#40ffaa', '#4079ff', '#40ffaa']}
            animationSpeed={3}
            showBorder
            className="font-bold leading-tight"
            pauseOnHover
          >
            {t('hero.name')}
          </GradientText>
        </h1>

        <p className="text-lg text-neutral-400 max-w-xl mx-auto mb-8 leading-relaxed">
          {t('hero.description')}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#projects"
            className="w-full sm:w-auto px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-neutral-900"
          >
            {t('hero.ctaProjects')}
          </a>
          <a
            href="#contact"
            className="w-full sm:w-auto px-6 py-3 border-2 border-indigo-600 text-indigo-400 hover:bg-indigo-600/10 text-white font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-neutral-900"
          >
            {t('hero.ctaContact')}
          </a>
        </div>

        <p className="mt-6 text-sm text-neutral-500">
          <span className="inline-flex items-center gap-1">
            <span aria-hidden="true">📍</span> {t('hero.location')}
          </span>
        </p>
      </div>
    </section>
  );
}
