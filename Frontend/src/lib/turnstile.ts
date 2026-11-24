import { useEffect, useRef, useState } from 'react';
import { getPublicConfig } from './api';

type TurnstileApi = {
  render: (el: HTMLElement, opts: object) => void;
  reset: (el: HTMLElement) => void;
};

function getTurnstileApi(): TurnstileApi | undefined {
  return (window as unknown as { turnstile?: TurnstileApi }).turnstile;
}

export function useTurnstile() {
  const [siteKey, setSiteKey] = useState<string | null>(null);
  const widgetRef = useRef<HTMLDivElement>(null);
  const renderedRef = useRef(false);

  useEffect(() => {
    getPublicConfig()
      .then((config) => setSiteKey(config.turnstileSiteKey))
      .catch(() => setSiteKey(null));
  }, []);

  useEffect(() => {
    if (!siteKey) return;
    const render = () => {
      const api = getTurnstileApi();
      if (api && widgetRef.current && !renderedRef.current) {
        renderedRef.current = true;
        api.render(widgetRef.current, { sitekey: siteKey });
      }
    };
    if (getTurnstileApi()) {
      render();
      return;
    }
    const existing = document.getElementById('cf-turnstile-script');
    if (existing) {
      existing.addEventListener('load', render);
      return;
    }
    const script = document.createElement('script');
    script.id = 'cf-turnstile-script';
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    script.async = true;
    script.defer = true;
    script.addEventListener('load', render);
    document.head.appendChild(script);
  }, [siteKey]);

  function getToken(): string {
    return (
      widgetRef.current?.querySelector<HTMLInputElement>(
        'input[name="cf-turnstile-response"]',
      )?.value ?? ''
    );
  }

  function resetWidget(): void {
    const api = getTurnstileApi();
    if (api && widgetRef.current && typeof api.reset === 'function') {
      api.reset(widgetRef.current);
    }
  }

  return { siteKey, widgetRef, getToken, resetWidget };
}
