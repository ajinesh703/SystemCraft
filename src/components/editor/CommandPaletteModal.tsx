import React, { useMemo, useState } from 'react';
import { useDiagramStore } from '@/store/useDiagramStore';
import { SYSTEM_ELEMENTS } from '@/data/elements';
import { ARCHITECTURE_TEMPLATES } from '@/data/templates';
import { ElementIcon } from '@/components/icons/ElementIcon';
import { Input, Modal } from '@/components/ui/primitives';
import { LayoutTemplate, Search, Sparkles } from 'lucide-react';

export const CommandPaletteModal: React.FC = () => {
  const {
    commandOpen,
    setCommandOpen,
    setCurrentPage,
    addElementNode,
    loadTemplate,
    autoLayout,
    saveCurrentProject,
    toggleTheme,
  } = useDiagramStore();

  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const pages = [
      { id: 'editor', label: 'Go to Diagram Editor', action: () => setCurrentPage('editor') },
      { id: 'templates', label: 'Browse 20 Architecture Templates', action: () => setCurrentPage('templates') },
      { id: 'components', label: 'Browse Component Library', action: () => setCurrentPage('components') },
      { id: 'learn', label: 'Open Learning Center', action: () => setCurrentPage('learn') },
      { id: 'projects', label: 'Manage My Projects', action: () => setCurrentPage('projects') },
      { id: 'docs', label: 'Read Documentation & Shortcuts', action: () => setCurrentPage('docs') },
      { id: 'layout', label: 'Action: Auto-Layout Diagram', action: () => autoLayout('LR') },
      { id: 'save', label: 'Action: Save Current Project', action: () => saveCurrentProject() },
      { id: 'theme', label: 'Action: Toggle Dark / Light Theme', action: () => toggleTheme() },
    ].filter((p) => !q || p.label.toLowerCase().includes(q));

    const templates = ARCHITECTURE_TEMPLATES.filter(
      (t) => !q || t.name.toLowerCase().includes(q) || t.category.toLowerCase().includes(q)
    ).slice(0, 5);

    const elements = SYSTEM_ELEMENTS.filter(
      (e) => !q || e.name.toLowerCase().includes(q) || e.category.toLowerCase().includes(q)
    ).slice(0, 6);

    return { pages, templates, elements };
  }, [query, setCurrentPage, autoLayout, saveCurrentProject, toggleTheme]);

  return (
    <Modal
      open={commandOpen}
      onClose={() => setCommandOpen(false)}
      title="Command Search"
      description="Quickly add components, load templates, or jump to any page."
      maxWidth="max-w-xl"
    >
      <div className="space-y-3">
        <div className="relative">
          <Search className="w-4 h-4 text-[var(--sc-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
          <Input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a component, template, or command..."
            className="pl-9 h-9 text-sm"
          />
        </div>

        <div className="max-h-80 overflow-y-auto space-y-3 pr-1">
          {results.elements.length > 0 && (
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-[var(--sc-muted)] px-2 mb-1">
                Add Component to Canvas
              </div>
              {results.elements.map((el) => (
                <button
                  key={el.id}
                  onClick={() => {
                    addElementNode(el.id, { x: 260, y: 180 });
                    setCurrentPage('editor');
                    setCommandOpen(false);
                  }}
                  className="w-full flex items-center justify-between px-2.5 py-2 rounded-lg hover:bg-[var(--sc-card)] text-left text-xs"
                >
                  <span className="flex items-center gap-2 font-medium">
                    <ElementIcon name={el.icon} className="w-4 h-4 text-indigo-400" />
                    {el.name}
                  </span>
                  <span className="text-[10px] text-[var(--sc-muted)]">{el.category}</span>
                </button>
              ))}
            </div>
          )}

          {results.templates.length > 0 && (
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-[var(--sc-muted)] px-2 mb-1">
                Load Architecture Template
              </div>
              {results.templates.map((tpl) => (
                <button
                  key={tpl.id}
                  onClick={() => {
                    loadTemplate(tpl);
                    setCommandOpen(false);
                  }}
                  className="w-full flex items-center justify-between px-2.5 py-2 rounded-lg hover:bg-[var(--sc-card)] text-left text-xs"
                >
                  <span className="flex items-center gap-2 font-medium">
                    <LayoutTemplate className="w-4 h-4 text-cyan-400" />
                    {tpl.name}
                  </span>
                  <span className="text-[10px] text-[var(--sc-muted)]">{tpl.difficulty}</span>
                </button>
              ))}
            </div>
          )}

          {results.pages.length > 0 && (
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-[var(--sc-muted)] px-2 mb-1">
                Navigation & Actions
              </div>
              {results.pages.map((p) => (
                <button
                  key={p.id}
                  onClick={() => {
                    p.action();
                    setCommandOpen(false);
                  }}
                  className="w-full flex items-center gap-2 px-2.5 py-2 rounded-lg hover:bg-[var(--sc-card)] text-left text-xs font-medium"
                >
                  <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                  {p.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
};
