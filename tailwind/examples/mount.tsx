// Mounts one example as a static page (used by scripts/build-tailwind-examples.js). "Replay demo" remounts it.
import * as React from 'react';
import { createRoot } from 'react-dom/client';

export function mount(Screen: React.ComponentType) {
  function Host() {
    const [run, setRun] = React.useState(0);
    React.useEffect(() => {
      const replay = () => setRun((n) => n + 1);
      window.addEventListener('tandem-replay', replay);
      return () => window.removeEventListener('tandem-replay', replay);
    }, []);
    return <Screen key={run} />;
  }
  createRoot(document.getElementById('app')!).render(<Host />);
}
