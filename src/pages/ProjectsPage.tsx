import React, { useState } from 'react';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { useDiagramStore } from '@/store/useDiagramStore';
import { Button, Input } from '@/components/ui/primitives';
import { formatRelativeTime } from '@/lib/utils';
import { Copy, Download, FilePlus2, FolderOpen, Pencil, Trash2, Upload } from 'lucide-react';

export const ProjectsPage: React.FC = () => {
  const {
    projects,
    newDiagram,
    openProject,
    duplicateProject,
    deleteProject,
    renameProject,
    importProjectJson,
    setCurrentPage,
    saveCurrentProject,
  } = useDiagramStore();

  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const res = importProjectJson(String(reader.result || ''));
      if (!res.ok) setError(res.error || 'Invalid JSON file');
    };
    reader.readAsText(file);
  };

  const handleDownloadProject = (id: string) => {
    const proj = projects.find((p) => p.id === id);
    if (!proj) return;
    const blob = new Blob([JSON.stringify(proj, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${proj.name.toLowerCase().replace(/[^a-z0-9-_]+/g, '-')}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[var(--sc-bg)] text-[var(--sc-text)]">
      <SiteHeader />

      <main className="max-w-6xl mx-auto px-4 py-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">My Projects</h1>
            <p className="text-xs text-[var(--sc-muted)] mt-1">
              Locally saved diagrams in browser storage with JSON import & export.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button size="sm" variant="outline" onClick={() => saveCurrentProject()}>
              Save Active Canvas
            </Button>
            <label className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md border border-[var(--sc-border)] bg-[var(--sc-sidebar)] hover:bg-[var(--sc-card)] text-xs font-medium cursor-pointer">
              <Upload className="w-3.5 h-3.5" />
              Import JSON
              <input
                type="file"
                accept=".json,application/json"
                onChange={handleImport}
                className="hidden"
              />
            </label>
            <Button
              size="sm"
              variant="primary"
              onClick={() => {
                newDiagram();
                setCurrentPage('editor');
              }}
            >
              <FilePlus2 className="w-3.5 h-3.5" />
              New Project
            </Button>
          </div>
        </div>

        {error && (
          <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-xs text-red-400">
            {error}
          </div>
        )}

        {projects.length === 0 ? (
          <div className="p-12 rounded-2xl border border-dashed border-[var(--sc-border)] bg-[var(--sc-sidebar)] text-center space-y-3">
            <FolderOpen className="w-10 h-10 text-[var(--sc-muted)] mx-auto" />
            <div className="text-sm font-semibold">No saved projects yet</div>
            <p className="text-xs text-[var(--sc-muted)] max-w-md mx-auto">
              Open the Studio Editor and click Save (or press Ctrl+S) to store your architecture diagrams locally.
            </p>
            <Button size="sm" variant="primary" onClick={() => setCurrentPage('editor')}>
              Open Studio Editor
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects.map((proj) => (
              <div
                key={proj.id}
                className="p-4 rounded-xl border border-[var(--sc-border)] bg-[var(--sc-sidebar)] flex flex-col justify-between gap-4"
              >
                <div className="space-y-1.5">
                  {renamingId === proj.id ? (
                    <Input
                      autoFocus
                      value={renameValue}
                      onChange={(e) => setRenameValue(e.target.value)}
                      onBlur={() => {
                        if (renameValue.trim()) renameProject(proj.id, renameValue.trim());
                        setRenamingId(null);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          if (renameValue.trim()) renameProject(proj.id, renameValue.trim());
                          setRenamingId(null);
                        }
                      }}
                    />
                  ) : (
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-semibold truncate">{proj.name}</h3>
                      <button
                        onClick={() => {
                          setRenamingId(proj.id);
                          setRenameValue(proj.name);
                        }}
                        className="text-[var(--sc-muted)] hover:text-[var(--sc-text)]"
                        title="Rename"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                  <p className="text-xs text-[var(--sc-muted)]">
                    {proj.nodes.length} nodes • {proj.edges.length} connections
                  </p>
                  <p className="text-[11px] text-[var(--sc-muted)]">
                    Updated {formatRelativeTime(proj.updatedAt)}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 pt-3 border-t border-[var(--sc-border)]">
                  <Button
                    size="xs"
                    variant="primary"
                    onClick={() => openProject(proj.id)}
                    className="flex-1"
                  >
                    Open
                  </Button>
                  <Button
                    size="icon"
                    variant="outline"
                    onClick={() => duplicateProject(proj.id)}
                    title="Duplicate"
                    className="h-7 w-7"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </Button>
                  <Button
                    size="icon"
                    variant="outline"
                    onClick={() => handleDownloadProject(proj.id)}
                    title="Export JSON"
                    className="h-7 w-7"
                  >
                    <Download className="w-3.5 h-3.5" />
                  </Button>
                  <Button
                    size="icon"
                    variant="destructive"
                    onClick={() => deleteProject(proj.id)}
                    title="Delete"
                    className="h-7 w-7"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};
