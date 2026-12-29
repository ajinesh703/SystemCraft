import React from 'react';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { useDiagramStore } from '@/store/useDiagramStore';
import { Button } from '@/components/ui/primitives';
import { Keyboard, PenTool } from 'lucide-react';

const SHORTCUTS = [
  { keys: 'Ctrl + Z', action: 'Undo last canvas action' },
  { keys: 'Ctrl + Y', action: 'Redo undone action' },
  { keys: 'Ctrl + C', action: 'Copy selected nodes' },
  { keys: 'Ctrl + V', action: 'Paste copied nodes' },
  { keys: 'Ctrl + D', action: 'Duplicate selected nodes' },
  { keys: 'Delete / Backspace', action: 'Delete selected nodes or edges' },
  { keys: 'Ctrl + A', action: 'Select all nodes and connections' },
  { keys: 'Ctrl + S', action: 'Save project to local storage' },
  { keys: 'Ctrl + + / -', action: 'Zoom in / Zoom out' },
  { keys: 'Ctrl + K', action: 'Open Command Search' },
  { keys: 'Shift + Click', action: 'Multi-select multiple components' },
];

export const DocsPage: React.FC = () => {
  const { setCurrentPage } = useDiagramStore();

  return (
    <div className="min-h-screen bg-[var(--sc-bg)] text-[var(--sc-text)]">
      <SiteHeader />

      <main className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Documentation & Shortcuts</h1>
            <p className="text-xs text-[var(--sc-muted)] mt-1">
              Everything you need to build, learn, and export diagrams in SystemCraft.
            </p>
          </div>
          <Button size="sm" variant="primary" onClick={() => setCurrentPage('editor')}>
            <PenTool className="w-3.5 h-3.5" />
            Open Studio
          </Button>
        </div>

        <section className="p-5 rounded-xl border border-[var(--sc-border)] bg-[var(--sc-sidebar)] space-y-3">
          <h2 className="text-base font-semibold flex items-center gap-2">
            <Keyboard className="w-4 h-4 text-indigo-400" />
            Keyboard Shortcuts
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {SHORTCUTS.map((s) => (
              <div
                key={s.keys}
                className="flex items-center justify-between px-3 py-2 rounded-lg bg-[var(--sc-bg)] border border-[var(--sc-border)] text-xs"
              >
                <span className="text-[var(--sc-muted)]">{s.action}</span>
                <kbd className="px-2 py-0.5 rounded bg-[var(--sc-card)] border border-[var(--sc-border)] font-mono text-[11px]">
                  {s.keys}
                </kbd>
              </div>
            ))}
          </div>
        </section>

        <section className="p-5 rounded-xl border border-[var(--sc-border)] bg-[var(--sc-sidebar)] space-y-3">
          <h2 className="text-base font-semibold">Connector Types Guide</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            {[
              { name: 'Solid Arrow', desc: 'Standard synchronous API call or data flow (HTTP, REST, gRPC, SQL).' },
              { name: 'Dashed Arrow', desc: 'Asynchronous communication (Kafka events, message queues, webhooks).' },
              { name: 'Dotted Line', desc: 'Optional, indirect, or telemetry/logging relationship.' },
              { name: 'Bidirectional Arrow', desc: 'Two-way persistent channel (WebSocket, cache read/write, sync).' },
              { name: 'No Arrow', desc: 'Logical or physical association without directional flow.' },
              { name: 'Thick Arrow', desc: 'High-volume data transfer (video streaming, bulk ETL, media upload).' },
            ].map((c) => (
              <div key={c.name} className="p-3 rounded-lg bg-[var(--sc-bg)] border border-[var(--sc-border)]">
                <div className="font-semibold text-indigo-400">{c.name}</div>
                <div className="text-[var(--sc-muted)] mt-0.5">{c.desc}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="p-5 rounded-xl border border-[var(--sc-border)] bg-[var(--sc-sidebar)] space-y-2 text-xs text-[var(--sc-muted)] leading-relaxed">
          <h2 className="text-base font-semibold text-[var(--sc-text)]">About SystemCraft</h2>
          <p>
            SystemCraft – System Design Studio combines visual diagramming with built-in architectural education. All diagrams are saved locally in your browser via localStorage, and can be exported to PNG, SVG, PDF, or JSON at any time.
          </p>
        </section>
      </main>
    </div>
  );
};
