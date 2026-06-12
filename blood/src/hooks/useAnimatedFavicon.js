import { useEffect } from 'react';
import { ANIMATED_AUTH_GIF, STATIC_FAVICON } from '../constants/brandAssets';

export function useAnimatedFavicon(enabled = true) {
  useEffect(() => {
    if (!enabled) return undefined;

    let link = document.querySelector("link[rel='icon']");
    const previousType = link?.type || 'image/png';
    const previousHref = link?.getAttribute('href') || STATIC_FAVICON;

    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.head.appendChild(link);
    }

    link.type = 'image/gif';
    link.href = ANIMATED_AUTH_GIF;

    return () => {
      link.type = previousType;
      link.href = previousHref;
    };
  }, [enabled]);
}
