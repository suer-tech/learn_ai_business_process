import { useDictionary } from '../hooks/useDictionary';

export function Footer() {
  const { dict } = useDictionary();

  return (
    <footer className="bg-zinc-50 dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800 py-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-between gap-6 md:flex-row">
        <div className="flex items-center gap-2 text-zinc-500 dark:text-zinc-400">
          <div className="w-6 h-6 rounded bg-zinc-300 dark:bg-zinc-700 text-white dark:text-zinc-100 flex items-center justify-center font-bold font-mono tracking-tighter text-xs">
            AI
          </div>
          <span className="text-sm font-medium">{dict.footer.rights}</span>
        </div>
        <div className="text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors">
          <a
            href="mailto:ai.studio.ufa@mail.ru"
            className="focus:outline-none rounded focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-zinc-50"
          >
            {dict.footer.contact}
          </a>
        </div>
      </div>
    </footer>
  );
}
