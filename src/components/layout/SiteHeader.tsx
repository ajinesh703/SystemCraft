import React from 'react';
import { useDiagramStore } from '@/store/useDiagramStore';
import type { AppPage } from '@/types/diagram';
import { Button } from '@/components/ui/primitives';
import { Command, Moon, PenTool, Sun } from 'lucide-react';

const NAV_ITEMS: { id: AppPage; label: string }[] = [
  { id: 'landing', label: 'Home' },
  { id: 'editor', label: 'Studio Editor' },
  { id: 'components', label: 'Components' },
  { id: 'learn', label: 'Learning Center' },
  { id: 'templates', label: 'Templates' },
  { id: 'projects', label: 'My Projects' },
  { id: 'docs', label: 'Docs' },
];

export const SiteHeader: React.FC = () => {
  const { currentPage, setCurrentPage, theme, toggleTheme, setCommandOpen } =
    useDiagramStore();

  return (
    <header className="sticky top-0 z-40 h-14 border-b border-[var(--sc-border)] bg-[var(--sc-sidebar)]/90 backdrop-blur">
      <div className="max-w-7xl mx-auto h-full px-4 flex items-center justify-between gap-4">
        <button
          onClick={() => setCurrentPage('landing')}
          className="flex items-center gap-2.5 font-semibold text-sm tracking-tight"
        >
          <div className="w-8 h-8 rounded-lg bg-[#c6ae79] flex items-center justify-center text-[#09090b] font-bold text-xs shadow-sm">
            SC
          </div>
          <div className="text-left">
            <div className="leading-none">SystemCraft</div>
            <div className="text-[10px] text-[var(--sc-muted)] font-normal mt-0.5">
              System Design Studio
            </div>
          </div>
        </button>

        <nav className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                currentPage === item.id
                  ? 'bg-indigo-600/15 text-indigo-400 border border-indigo-500/30'
                  : 'text-[var(--sc-muted)] hover:text-[var(--sc-text)] hover:bg-[var(--sc-card)]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="https://github.com/ajinesh703/SystemCraft"
            target="_blank"
            rel="noopener noreferrer"
            title="View on GitHub"
            className="h-8 w-8 rounded-md flex items-center justify-center text-[var(--sc-muted)] hover:text-[var(--sc-text)] hover:bg-[var(--sc-card)] transition-colors"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
            </svg>
          </a>
          <Button
            size="sm"
            variant="outline"
            onClick={() => setCommandOpen(true)}
            className="hidden sm:inline-flex"
          >
            <Command className="w-3.5 h-3.5" />
            <span>Search</span>
          </Button>
          <Button size="icon" variant="ghost" onClick={toggleTheme} title="Toggle Theme">
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </Button>
          <Button size="sm" variant="primary" onClick={() => setCurrentPage('editor')}>
            <PenTool className="w-3.5 h-3.5" />
            Launch Studio
          </Button>
        </div>
      </div>
    </header>
  );
};
