'use client';

import { useEffect } from 'react';

const COOKBOOK_API_KEY =
  process.env.NEXT_PUBLIC_COOKBOOK_KEY ??
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI2NzU4Y2YyODM4NTcxODU5MjU0MGIyMDciLCJpYXQiOjE3MzM4NzM0NDgsImV4cCI6MjA0OTQ0OTQ0OH0.Z3cv3HuMkYq3aYZYzCKkkYuM5LI3KG-kuA0R-GaSMV4';

export function AskWalrusWidget() {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    let container = document.getElementById('__cookbook') as HTMLDivElement | null;
    if (!container) {
      container = document.createElement('div');
      container.id = '__cookbook';
      container.dataset.apiKey = COOKBOOK_API_KEY;
      document.body.appendChild(container);
    }

    let script = document.getElementById('__cookbook-script') as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = '__cookbook-script';
      script.src = 'https://cdn.jsdelivr.net/npm/@cookbookdev/docsbot/dist/standalone/index.cjs.js';
      script.async = true;
      script.crossOrigin = 'anonymous';
      document.head.appendChild(script);
    }

    const blocker = (event: KeyboardEvent) => {
      event.stopPropagation();
    };

    const handleModalState = (event: Event) => {
      const detail = (event as CustomEvent<{ isOpen: boolean }>).detail;
      if (detail?.isOpen) {
        document.body.addEventListener('keydown', blocker, { capture: true });
      } else {
        document.body.removeEventListener('keydown', blocker, { capture: true });
      }
    };

    document.addEventListener('cookbook:modal:state:change', handleModalState as EventListener);

    return () => {
      document.removeEventListener(
        'cookbook:modal:state:change',
        handleModalState as EventListener,
      );
      document.body.removeEventListener('keydown', blocker, { capture: true });
    };
  }, []);

  return null;
}
