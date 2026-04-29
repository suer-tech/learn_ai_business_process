import { Link, useLocation, useNavigate } from 'react-router';
import { useDictionary } from '../hooks/useDictionary';
import { useTheme } from '../hooks/useTheme';
import { ArrowRight, Globe, Moon, Sun } from 'lucide-react';

export function Header() {
  const { dict, lang } = useDictionary();
  const { theme, toggle } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  const toggleLang = () => {
    const newLang = lang === 'ru' ? 'en' : 'ru';
    const newPath = location.pathname.replace(/^\/(ru|en)/, `/${newLang}`);
    navigate(newPath + location.hash);
  };

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/70 dark:bg-zinc-950/70 border-b border-zinc-200 dark:border-zinc-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <Link
              to={`/${lang}`}
              className="flex items-center gap-2 group focus:outline-none rounded-lg focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-zinc-50 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950"
            >
              <div className="w-8 h-8 rounded bg-zinc-900 dark:bg-zinc-50 text-white dark:text-zinc-900 flex items-center justify-center font-bold font-mono tracking-tighter">
                AI
              </div>
              <span className="font-semibold text-zinc-900 dark:text-zinc-50 tracking-tight group-hover:text-zinc-600 dark:group-hover:text-zinc-300 transition-colors">
                Ilshat Suyargulov
              </span>
            </Link>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <Link
              to={`/${lang}#curriculum`}
              className="text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors focus:outline-none rounded focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-zinc-50"
            >
              {dict.nav.course}
            </Link>
            <Link
              to={`/${lang}/consulting`}
              className="text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors focus:outline-none rounded focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-zinc-50"
            >
              {dict.nav.consulting}
            </Link>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={toggle}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className="flex items-center justify-center w-8 h-8 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50 bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-zinc-50"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={toggleLang}
              aria-label="Switch language"
              className="flex items-center gap-1.5 px-2 py-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50 bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-zinc-50"
            >
              <Globe className="w-4 h-4" />
              {lang === 'ru' ? 'EN' : 'RU'}
            </button>
            <Link
              to={`/${lang}/consulting`}
              className="hidden sm:flex items-center gap-2 bg-zinc-900 dark:bg-zinc-50 text-white dark:text-zinc-900 text-sm font-medium px-4 py-2 rounded-lg hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-zinc-50 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950"
            >
              {dict.nav.consulting}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
