'use client';
import {createContext, useContext, useEffect, useMemo, useState} from 'react';
import {Monitor, Moon, Sun} from 'lucide-react';

export type ThemeMode = 'light' | 'dark' | 'system';

const ThemeContext = createContext<{mode: ThemeMode; setMode: (mode: ThemeMode) => void}>({
  mode: 'system',
  setMode: () => {},
});

function resolveDark(mode: ThemeMode) {
  if (mode === 'dark') return true;
  if (mode === 'light') return false;
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

export function applyTheme(mode: ThemeMode) {
  const dark = resolveDark(mode);
  document.documentElement.classList.toggle('dark', dark);
  document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
}

export function ThemeProvider({children}: {children: React.ReactNode}) {
  const [mode, setModeState] = useState<ThemeMode>('system');

  useEffect(() => {
    const stored = localStorage.getItem('jsv-theme');
    const next = stored === 'light' || stored === 'dark' || stored === 'system' ? stored : 'system';
    setModeState(next);
    applyTheme(next);
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => {
      const current = (localStorage.getItem('jsv-theme') as ThemeMode) || 'system';
      if (current === 'system') applyTheme('system');
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  const setMode = (next: ThemeMode) => {
    setModeState(next);
    localStorage.setItem('jsv-theme', next);
    applyTheme(next);
  };

  const value = useMemo(() => ({mode, setMode}), [mode]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}

export function ThemeToggle() {
  const {mode, setMode} = useTheme();
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const options: {id: ThemeMode; label: string; icon: typeof Sun}[] = [
    {id: 'light', label: 'Light', icon: Sun},
    {id: 'dark', label: 'Dark', icon: Moon},
    {id: 'system', label: 'System', icon: Monitor},
  ];
  return (
    <div className="inline-flex rounded-full border border-border bg-card p-1" role="group" aria-label="Color theme">
      {options.map(({id, label, icon: Icon}) => (
        <button
          key={id}
          type="button"
          aria-pressed={ready ? mode === id : undefined}
          aria-label={`${label} theme`}
          title={`${label} theme`}
          onClick={() => setMode(id)}
          className={`rounded-full p-2 ${ready && mode === id ? 'bg-primary text-primary-foreground' : 'text-muted hover:text-foreground'}`}
        >
          <Icon size={16} />
        </button>
      ))}
    </div>
  );
}

export const themeScript = `(()=>{try{const t=localStorage.getItem('jsv-theme')||'system';const d=t==='dark'||(t==='system'&&matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',d);document.documentElement.style.colorScheme=d?'dark':'light';}catch(e){}})();`;
