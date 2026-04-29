import { useParams } from 'react-router';
import { dictionaries, Language } from '../i18n';

export function useDictionary() {
  const { lang } = useParams<{ lang: string }>();
  const currentLang = (lang === 'en' ? 'en' : 'ru') as Language;
  
  return {
    dict: dictionaries[currentLang],
    lang: currentLang,
  };
}
