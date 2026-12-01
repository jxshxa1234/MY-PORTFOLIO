import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { soundEngine } from '../utils/soundEngine';

export type ThemeMode = 'dark' | 'light';
export type PlaygroundTab = 'sentiment' | 'tictactoe' | 'nexus';

interface PortfolioContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  setTheme: (mode: ThemeMode) => void;
  soundEnabled: boolean;
  toggleSound: () => void;
  ambientEnabled: boolean;
  toggleAmbient: () => void;
  sfxVolume: number;
  setSfxVolume: (v: number) => void;
  ambientVolume: number;
  setAmbientVolume: (v: number) => void;
  reducedMotion: boolean;
  commandPaletteOpen: boolean;
  setCommandPaletteOpen: (open: boolean) => void;
  terminalOpen: boolean;
  setTerminalOpen: (open: boolean) => void;
  resumeOpen: boolean;
  setResumeOpen: (open: boolean) => void;
  activeProjectId: string | null;
  setActiveProjectId: (id: string | null) => void;
  activeSkillId: string;
  setActiveSkillId: (id: string) => void;
  activePlaygroundTab: PlaygroundTab;
  setActivePlaygroundTab: (tab: PlaygroundTab) => void;
  secretNexusOpen: boolean;
  setSecretNexusOpen: (open: boolean) => void;
  sectionFlash: string | null;
  navigateToSection: (sectionId: string) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  playSound: (kind: 'click' | 'hover' | 'open' | 'success') => void;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

const THEME_STORAGE_KEY = 'jw-digital-universe-theme';

export const PortfolioProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') return 'dark';
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    return stored === 'light' ? 'light' : 'dark';
  });

  // Audio strictly muted by default
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [ambientEnabled, setAmbientEnabled] = useState(false);
  const [sfxVolume, setSfxVolumeState] = useState(0.28);
  const [ambientVolume, setAmbientVolumeState] = useState(0.16);

  const [reducedMotion, setReducedMotion] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [activeSkillId, setActiveSkillId] = useState<string>('python');
  const [activePlaygroundTab, setActivePlaygroundTab] =
    useState<PlaygroundTab>('tictactoe');
  const [secretNexusOpen, setSecretNexusOpen] = useState(false);
  const [sectionFlash, setSectionFlash] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors in restricted environments
    }
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', theme === 'dark' ? '#030712' : '#f2f8ff');
    }
  }, [theme]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const t = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(t);
  }, [toastMessage]);

  const playSound = useCallback(
    (kind: 'click' | 'hover' | 'open' | 'success') => {
      soundEngine.playTone(kind);
    },
    [],
  );

  const setTheme = useCallback((mode: ThemeMode) => {
    setThemeState(mode);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      soundEngine.playTone('click');
      showToast(
        next === 'dark'
          ? 'Theme: Deep Space Neon Blue'
          : 'Theme: Futuristic Light Blue',
      );
      return next;
    });
  }, [showToast]);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      soundEngine.setEnabled(next);
      if (next) {
        soundEngine.playTone('success');
        showToast('Interactive audio enabled');
      } else {
        setAmbientEnabled(false);
        showToast('Audio muted');
      }
      return next;
    });
  }, [showToast]);

  const toggleAmbient = useCallback(() => {
    setAmbientEnabled((prev) => {
      const next = !prev;
      if (next && !soundEnabled) {
        setSoundEnabled(true);
        soundEngine.setEnabled(true);
      }
      soundEngine.setAmbientEnabled(next);
      showToast(next ? 'Ambient synth layer enabled' : 'Ambient synth paused');
      return next;
    });
  }, [soundEnabled, showToast]);

  const setSfxVolume = useCallback((v: number) => {
    setSfxVolumeState(v);
    soundEngine.setSfxVolume(v);
  }, []);

  const setAmbientVolume = useCallback((v: number) => {
    setAmbientVolumeState(v);
    soundEngine.setAmbientVolume(v);
  }, []);

  const navigateToSection = useCallback(
    (sectionId: string) => {
      const el = document.getElementById(sectionId);
      if (!el) return;
      soundEngine.playTone('click');
      el.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
      // Special subtle transition highlight when jumping to flagship sections
      if (sectionId === 'projects' || sectionId === 'vision') {
        setSectionFlash(sectionId);
        window.setTimeout(() => setSectionFlash(null), 900);
      }
    },
    [reducedMotion],
  );

  // Global keyboard shortcuts: Ctrl+K / Cmd+K for Command Palette, Alt+T for Terminal, Shift+Alt+N for Secret NEXUS Easter Egg
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandPaletteOpen((prev) => {
          const next = !prev;
          if (next) soundEngine.playTone('open');
          return next;
        });
        return;
      }

      if (e.altKey && e.key.toLowerCase() === 't') {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
        soundEngine.playTone('open');
        return;
      }

      if (e.shiftKey && e.altKey && e.key.toLowerCase() === 'n') {
        e.preventDefault();
        setSecretNexusOpen((prev) => !prev);
        soundEngine.playTone('success');
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <PortfolioContext.Provider
      value={{
        theme,
        toggleTheme,
        setTheme,
        soundEnabled,
        toggleSound,
        ambientEnabled,
        toggleAmbient,
        sfxVolume,
        setSfxVolume,
        ambientVolume,
        setAmbientVolume,
        reducedMotion,
        commandPaletteOpen,
        setCommandPaletteOpen,
        terminalOpen,
        setTerminalOpen,
        resumeOpen,
        setResumeOpen,
        activeProjectId,
        setActiveProjectId,
        activeSkillId,
        setActiveSkillId,
        activePlaygroundTab,
        setActivePlaygroundTab,
        secretNexusOpen,
        setSecretNexusOpen,
        sectionFlash,
        navigateToSection,
        toastMessage,
        showToast,
        playSound,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolio must be used within PortfolioProvider');
  }
  return ctx;
}
