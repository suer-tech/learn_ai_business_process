import { useState, FormEvent } from 'react';
import { useDictionary } from '../hooks/useDictionary';
import { Send, CheckCircle2, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const W3F_KEY = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;
const FALLBACK_EMAIL = 'ai.studio.ufa@mail.ru';

type Status = 'idle' | 'loading' | 'success' | 'error' | 'missing';

export function ConsultForm({ source }: { source?: string } = {}) {
  const { dict, lang } = useDictionary();
  const [status, setStatus] = useState<Status>('idle');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!W3F_KEY || W3F_KEY === 'YOUR_ACCESS_KEY_HERE') {
      setStatus('missing');
      return;
    }

    const form = e.currentTarget;
    const fd = new FormData(form);
    fd.append('access_key', W3F_KEY);
    fd.append('from_name', 'AI course site');
    fd.append('subject', `[Course] New lead${source ? ` — ${source}` : ''}`);
    fd.append('locale', lang);
    if (source) fd.append('source', source);

    setStatus('loading');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: fd,
      });
      const data = await res.json();
      if (data.success) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const errorText =
    lang === 'ru'
      ? `Не удалось отправить. Напишите напрямую: ${FALLBACK_EMAIL}`
      : `Could not send the message. Email me directly: ${FALLBACK_EMAIL}`;

  const missingText =
    lang === 'ru'
      ? `Форма временно недоступна. Напишите напрямую: ${FALLBACK_EMAIL}`
      : `Form is temporarily unavailable. Email me directly: ${FALLBACK_EMAIL}`;

  return (
    <div className="w-full max-w-lg mx-auto bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-zinc-200 dark:border-zinc-800 p-8 transition-colors">
      <h3 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50 mb-2">
        {dict.consulting.title}
      </h3>
      <p className="text-zinc-500 dark:text-zinc-400 mb-6 text-sm">
        {dict.consulting.subtitle}
      </p>

      <AnimatePresence mode="wait">
        {status === 'success' ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-8 text-center"
          >
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mb-4" />
            <p className="text-zinc-700 dark:text-zinc-200 font-medium">
              {dict.consulting.success}
            </p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <div>
              <input
                type="text"
                name="name"
                required
                placeholder={dict.consulting.namePlaceholder}
                autoComplete="name"
                className="w-full px-4 py-3 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:bg-white dark:focus:bg-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-900/10 dark:focus:ring-zinc-50/20 focus:border-zinc-900 dark:focus:border-zinc-300 transition-colors"
              />
            </div>
            <div>
              <input
                type="email"
                name="email"
                required
                placeholder={dict.consulting.emailPlaceholder}
                autoComplete="email"
                className="w-full px-4 py-3 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:bg-white dark:focus:bg-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-900/10 dark:focus:ring-zinc-50/20 focus:border-zinc-900 dark:focus:border-zinc-300 transition-colors"
              />
            </div>
            <div>
              <textarea
                name="message"
                required
                rows={4}
                placeholder={dict.consulting.processPlaceholder}
                className="w-full px-4 py-3 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:bg-white dark:focus:bg-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-900/10 dark:focus:ring-zinc-50/20 focus:border-zinc-900 dark:focus:border-zinc-300 transition-colors resize-none"
              />
            </div>

            {(status === 'error' || status === 'missing') && (
              <div className="flex items-start gap-2 rounded-lg border border-red-300/60 dark:border-red-500/30 bg-red-50 dark:bg-red-500/10 p-3 text-sm text-red-700 dark:text-red-300">
                <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
                <span>{status === 'missing' ? missingText : errorText}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full flex items-center justify-center gap-2 bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-900 px-6 py-3.5 rounded-lg font-medium hover:bg-zinc-800 dark:hover:bg-zinc-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-zinc-900 dark:focus:ring-zinc-50 dark:focus:ring-offset-zinc-900 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {status === 'loading' ? (
                <div className="w-5 h-5 border-2 border-white/30 dark:border-zinc-900/30 border-t-white dark:border-t-zinc-900 rounded-full animate-spin" />
              ) : (
                <>
                  {dict.consulting.submit}
                  <Send className="w-4 h-4" />
                </>
              )}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
