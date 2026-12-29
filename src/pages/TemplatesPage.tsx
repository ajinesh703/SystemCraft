import React, { useMemo, useState } from 'react';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { ARCHITECTURE_TEMPLATES } from '@/data/templates';
import { useDiagramStore } from '@/store/useDiagramStore';
import { Badge, Button, Input } from '@/components/ui/primitives';
import { AlertCircle, Layers, Search, Upload } from 'lucide-react';

export const TemplatesPage: React.FC = () => {
  const { loadTemplate, importProjectJson } = useDiagramStore();
  const [query, setQuery] = useState('');
  const [difficulty, setDifficulty] = useState<string>('All');
  const [importMsg, setImportMsg] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ARCHITECTURE_TEMPLATES.filter((t) => {
      const diffOk = difficulty === 'All' || t.difficulty === difficulty;
      const qOk =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.tags.some((tag) => tag.toLowerCase().includes(q));
      return diffOk && qOk;
    });
  }, [query, difficulty]);

  const handleImportTemplateFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const res = importProjectJson(String(reader.result || ''));
      if (!res.ok) setImportMsg(res.error || 'Import failed');
    };
    reader.readAsText(file);
  };

  return (
    <div className="min-h-screen bg-[var(--sc-bg)] text-[var(--sc-text)]">
      <SiteHeader />

      <main className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Architecture Templates (20)</h1>
            <p className="text-xs text-[var(--sc-muted)] mt-1">
              Load complete, connected system design diagrams directly onto the interactive canvas.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative w-64">
              <Search className="w-4 h-4 text-[var(--sc-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search templates..."
                className="pl-9 h-9"
              />
            </div>
            <label className="inline-flex items-center gap-1.5 h-9 px-3 rounded-md border border-[var(--sc-border)] bg-[var(--sc-sidebar)] hover:bg-[var(--sc-card)] text-xs font-medium cursor-pointer">
              <Upload className="w-3.5 h-3.5" />
              Import JSON
              <input
                type="file"
                accept=".json,application/json"
                onChange={handleImportTemplateFile}
                className="hidden"
              />
            </label>
          </div>
        </div>

        {/* Educational Disclaimer Banner */}
        <div className="flex items-start gap-2.5 p-3.5 rounded-xl border border-cyan-500/30 bg-cyan-500/5 text-xs text-[var(--sc-muted)]">
          <AlertCircle className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
          <span>
            <strong className="text-[var(--sc-text)]">Educational Reference Architectures:</strong>{' '}
            These templates are simplified educational blueprints designed for system design learning and interview preparation, rather than exact internal production architectures of real companies.
          </span>
        </div>

        {importMsg && (
          <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-xs text-red-400">
            {importMsg}
          </div>
        )}

        {/* Difficulty Filter */}
        <div className="flex items-center gap-2">
          {['All', 'Beginner', 'Intermediate', 'Advanced'].map((d) => (
            <button
              key={d}
              onClick={() => setDifficulty(d)}
              className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
                difficulty === d
                  ? 'bg-indigo-600 text-white border-indigo-500'
                  : 'bg-[var(--sc-sidebar)] text-[var(--sc-muted)] border-[var(--sc-border)] hover:text-[var(--sc-text)]'
              }`}
            >
              {d}
            </button>
          ))}
        </div>

        {/* Template Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((tpl) => (
            <div
              key={tpl.id}
              className="p-5 rounded-xl border border-[var(--sc-border)] bg-[var(--sc-sidebar)] flex flex-col justify-between gap-4 hover:border-indigo-500/50 transition-colors"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold">{tpl.name}</span>
                  <Badge
                    variant={
                      tpl.difficulty === 'Beginner'
                        ? 'success'
                        : tpl.difficulty === 'Intermediate'
                        ? 'accent'
                        : 'primary'
                    }
                  >
                    {tpl.difficulty}
                  </Badge>
                </div>
                <div className="text-[11px] text-indigo-400 font-medium">{tpl.category}</div>
                <p className="text-xs text-[var(--sc-muted)] leading-relaxed">
                  {tpl.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {tpl.tags.map((tag) => (
                    <Badge key={tag}>{tag}</Badge>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-[var(--sc-border)]">
                <span className="text-[11px] text-[var(--sc-muted)]">
                  {tpl.nodes.length} nodes • {tpl.edges.length} edges
                </span>
                <Button size="sm" variant="primary" onClick={() => loadTemplate(tpl)}>
                  <Layers className="w-3.5 h-3.5" />
                  Use Template
                </Button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};
