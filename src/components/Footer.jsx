import { useLanguage } from '../i18n/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="py-8 px-4 border-t border-neutral-800">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-neutral-500">
          &copy; {new Date().getFullYear()} Alejandro. {t('footer.rights')}
        </p>
        <p className="text-sm text-neutral-600">{t('footer.builtWith')}</p>
      </div>
    </footer>
  );
}
