import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE = 'GGTech Software Solutions';
const ORIGIN = 'https://ggtech.info';

// Sets the browser-tab title, meta description and canonical URL for a page.
function usePageMeta(title, description) {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = title ? `${title} | ${SITE}` : `${SITE} | Software, Websites & Career Guidance in Karimnagar`;

    if (description) {
      const meta = document.querySelector('meta[name="description"]');
      if (meta) meta.setAttribute('content', description);
    }

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', ORIGIN + pathname);
  }, [title, description, pathname]);
}

export default usePageMeta;
