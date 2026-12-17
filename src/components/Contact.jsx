import { useLanguage } from '../i18n/LanguageContext';

const CONTACT_ITEMS = [
  { key: 'github', href: 'https://github.com/Jandro-21', external: true },
  { key: 'linkedin', href: 'https://linkedin.com/in/alejandrodurillo-web-dev/', external: true },
  { key: 'email', href: 'mailto:alejandrodurillovargas21@gmail.com', external: false },
];

const SECTION_CLASSES = 'py-24 px-4';
const CONTAINER_CLASSES = 'max-w-3xl mx-auto text-center';
const TITLE_CLASSES = 'text-3xl font-bold text-white mb-2';
const SUBTITLE_CLASSES = 'text-neutral-400 mb-12 max-w-lg mx-auto';

function ExternalIcon() {
  return (
    <svg
      className="w-4 h-4"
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

export default function Contact() {
  const { t } = useLanguage();

  return (
    <section id="contact" className={SECTION_CLASSES} aria-labelledby="contact-title">
      <div className={CONTAINER_CLASSES}>
        <h2 id="contact-title" className={TITLE_CLASSES}>
          {t('contact.title')}
        </h2>
        <p className={SUBTITLE_CLASSES}>
          {t('contact.subtitle')}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
          {CONTACT_ITEMS.map((item, idx) => (
            <a
              key={idx}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noopener noreferrer' : undefined}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-indigo-400 border border-indigo-600 rounded-lg hover:bg-indigo-600/10 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-neutral-900"
            >
              {t(`contact.${item.key}`)}
              {item.external && <ExternalIcon />}
            </a>
          ))}
        </div>

        <p className="text-sm text-neutral-500">
          {t('contact.email')}:{' '}
          <a
            href="mailto:alejandrodurillovargas21@gmail.com"
            className="text-indigo-400 hover:underline focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-neutral-900 rounded"
          >
            alejandrodurillovargas21@gmail.com
          </a>
        </p>
      </div>
    </section>
  );
}
