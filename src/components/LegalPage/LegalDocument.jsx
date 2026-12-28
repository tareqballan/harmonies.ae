import LegalPage from './LegalPage';
import { BUILTIN_HTML } from '../../content/legal';
import { PAGE_META } from '../../pageMeta';

/** One legal document page: /<slug> in English, /ar/<slug> in Arabic. */
export default function LegalDocument({ slug, lang }) {
  const path = lang === 'ar' ? `/ar/${slug}` : `/${slug}`;
  const { title, description } = PAGE_META[path];
  return (
    <LegalPage
      lang={lang}
      title={title.split(' | ')[0]}
      description={description}
      path={path}
      builtinHtml={BUILTIN_HTML[lang][slug]}
    />
  );
}
