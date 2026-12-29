import { useEffect } from 'react';
import { useDiagramStore } from '@/store/useDiagramStore';
import { LandingPage } from '@/pages/LandingPage';
import { EditorPage } from '@/pages/EditorPage';
import { ComponentsPage } from '@/pages/ComponentsPage';
import { LearningCenterPage } from '@/pages/LearningCenterPage';
import { TemplatesPage } from '@/pages/TemplatesPage';
import { ProjectsPage } from '@/pages/ProjectsPage';
import { DocsPage } from '@/pages/DocsPage';
import { CommandPaletteModal } from '@/components/editor/CommandPaletteModal';

export function App() {
  const { currentPage, theme, setCommandOpen } = useDiagramStore();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [setCommandOpen]);

  return (
    <>
      {currentPage === 'landing' && <LandingPage />}
      {currentPage === 'editor' && <EditorPage />}
      {currentPage === 'components' && <ComponentsPage />}
      {currentPage === 'learn' && <LearningCenterPage />}
      {currentPage === 'templates' && <TemplatesPage />}
      {currentPage === 'projects' && <ProjectsPage />}
      {currentPage === 'docs' && <DocsPage />}
      <CommandPaletteModal />
    </>
  );
}

export default App;
