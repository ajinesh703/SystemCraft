import React, { useState } from 'react';
import { useReactFlow } from '@xyflow/react';
import { useDiagramStore } from '@/store/useDiagramStore';
import { Button, Input, Modal } from '@/components/ui/primitives';
import {
  Check,
  Command,
  Download,
  FilePlus2,
  GitBranch,
  Grid3X3,
  Magnet,
  Maximize2,
  Minimize2,
  Moon,
  PanelLeft,
  PanelRight,
  Redo2,
  Save,
  Scan,
  Share2,
  Sun,
  Tag,
  Undo2,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { formatRelativeTime } from '@/lib/utils';

export const TopToolbar: React.FC<{
  onOpenExport: () => void;
}> = ({ onOpenExport }) => {
  const {
    projectName,
    setProjectName,
    newDiagram,
    undo,
    redo,
    past,
    future,
    showGrid,
    toggleGrid,
    snapToGrid,
    toggleSnapToGrid,
    symbolOnlyMode,
    toggleSymbolOnlyMode,
    theme,
    toggleTheme,
    saveCurrentProject,
    lastSavedAt,
    leftSidebarOpen,
    setLeftSidebarOpen,
    rightSidebarOpen,
    setRightSidebarOpen,
    autoLayout,
    setCurrentPage,
    setCommandOpen,
    exportProjectJson,
  } = useDiagramStore();

  const { zoomIn, zoomOut, fitView } = useReactFlow();
  const [editingName, setEditingName] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen?.();
      setIsFullscreen(false);
    }
  };

  const handleCopyShareJson = async () => {
    try {
      await navigator.clipboard.writeText(exportProjectJson());
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2000);
    } catch {
      // fallback
    }
  };

  return (
    <header className="h-12 shrink-0 border-b border-[var(--sc-border)] bg-[var(--sc-sidebar)] px-3 flex items-center justify-between gap-2 z-30">
      {/* Left: Logo + Project Name + Sidebar Toggle */}
      <div className="flex items-center gap-2 min-w-0">
        <button
          onClick={() => setCurrentPage('landing')}
          className="flex items-center gap-2 pr-2 border-r border-[var(--sc-border)] hover:opacity-85 transition-opacity"
          title="Back to SystemCraft Home"
        >
          <div className="w-7 h-7 rounded-lg bg-[#c6ae79] flex items-center justify-center text-[#09090b] font-bold text-xs shadow-sm">
            SC
          </div>
          <span className="font-semibold text-sm tracking-tight hidden sm:inline">
            SystemCraft
          </span>
        </button>

        <Button
          size="icon"
          variant="ghost"
          onClick={() => setLeftSidebarOpen(!leftSidebarOpen)}
          title="Toggle Elements Library"
        >
          <PanelLeft className="w-4 h-4" />
        </Button>

        {editingName ? (
          <Input
            autoFocus
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            onBlur={() => setEditingName(false)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === 'Escape') setEditingName(false);
            }}
            className="w-48 h-7 text-xs font-medium"
          />
        ) : (
          <button
            onClick={() => setEditingName(true)}
            className="px-2 py-1 rounded hover:bg-[var(--sc-card)] text-xs font-medium text-[var(--sc-text)] truncate max-w-[180px]"
            title="Click to rename project"
          >
            {projectName}
          </button>
        )}

        {lastSavedAt && (
          <span className="hidden lg:inline text-[11px] text-[var(--sc-muted)]">
            Saved {formatRelativeTime(lastSavedAt)}
          </span>
        )}
      </div>

      {/* Center: Canvas Controls */}
      <div className="hidden md:flex items-center gap-1 bg-[var(--sc-bg)] border border-[var(--sc-border)] rounded-lg px-1.5 py-0.5">
        <Button size="icon" variant="ghost" onClick={newDiagram} title="New Diagram">
          <FilePlus2 className="w-3.5 h-3.5" />
        </Button>
        <div className="w-px h-4 bg-[var(--sc-border)]" />
        <Button
          size="icon"
          variant="ghost"
          onClick={undo}
          disabled={past.length === 0}
          title="Undo (Ctrl+Z)"
        >
          <Undo2 className="w-3.5 h-3.5" />
        </Button>
        <Button
          size="icon"
          variant="ghost"
          onClick={redo}
          disabled={future.length === 0}
          title="Redo (Ctrl+Y)"
        >
          <Redo2 className="w-3.5 h-3.5" />
        </Button>
        <div className="w-px h-4 bg-[var(--sc-border)]" />
        <Button size="icon" variant="ghost" onClick={() => zoomIn()} title="Zoom In (Ctrl++)">
          <ZoomIn className="w-3.5 h-3.5" />
        </Button>
        <Button size="icon" variant="ghost" onClick={() => zoomOut()} title="Zoom Out (Ctrl+-)">
          <ZoomOut className="w-3.5 h-3.5" />
        </Button>
        <Button
          size="icon"
          variant="ghost"
          onClick={() => fitView({ padding: 0.2 })}
          title="Fit to Screen"
        >
          <Scan className="w-3.5 h-3.5" />
        </Button>
        <Button
          size="icon"
          variant="ghost"
          onClick={() => {
            autoLayout('LR');
            setTimeout(() => fitView({ padding: 0.2 }), 60);
          }}
          title="Auto-Layout Diagram"
        >
          <GitBranch className="w-3.5 h-3.5" />
        </Button>
        <div className="w-px h-4 bg-[var(--sc-border)]" />
        <Button
          size="icon"
          variant={showGrid ? 'secondary' : 'ghost'}
          onClick={toggleGrid}
          title="Toggle Grid"
        >
          <Grid3X3 className="w-3.5 h-3.5" />
        </Button>
        <Button
          size="icon"
          variant={snapToGrid ? 'secondary' : 'ghost'}
          onClick={toggleSnapToGrid}
          title="Snap to Grid"
        >
          <Magnet className="w-3.5 h-3.5" />
        </Button>
        <div className="w-px h-4 bg-[var(--sc-border)]" />
        <Button
          size="sm"
          variant={symbolOnlyMode ? 'secondary' : 'ghost'}
          onClick={toggleSymbolOnlyMode}
          title="Toggle Symbol-Only Mode (Logo only vs Name & Description)"
          className="h-7 px-2 text-[11px]"
        >
          <Tag className="w-3.5 h-3.5" />
          <span>{symbolOnlyMode ? 'Symbol Only' : 'With Labels'}</span>
        </Button>
      </div>

      {/* Right: Search, Theme, Save, Export, Share */}
      <div className="flex items-center gap-1.5">
        <Button
          size="sm"
          variant="outline"
          onClick={() => setCommandOpen(true)}
          className="hidden xl:inline-flex text-[var(--sc-muted)]"
          title="Command Search (Ctrl+K)"
        >
          <Command className="w-3.5 h-3.5" />
          <span>Search</span>
          <kbd className="ml-1 text-[10px] px-1 py-0.2 rounded bg-[var(--sc-card)] border border-[var(--sc-border)]">
            Ctrl+K
          </kbd>
        </Button>

        <Button
          size="icon"
          variant="ghost"
          onClick={toggleTheme}
          title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
        >
          {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </Button>

        <Button
          size="icon"
          variant="ghost"
          onClick={toggleFullscreen}
          title="Toggle Fullscreen"
          className="hidden sm:inline-flex"
        >
          {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
        </Button>

        <Button
          size="sm"
          variant="default"
          onClick={() => saveCurrentProject()}
          title="Save Project Locally (Ctrl+S)"
        >
          <Save className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Save</span>
        </Button>

        <Button size="sm" variant="primary" onClick={onOpenExport}>
          <Download className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Export</span>
        </Button>

        <Button
          size="icon"
          variant="ghost"
          onClick={() => setShareOpen(true)}
          title="Share Diagram"
        >
          <Share2 className="w-4 h-4" />
        </Button>

        <a
          href="https://github.com/ajinesh703/SystemCraft"
          target="_blank"
          rel="noopener noreferrer"
          title="View SystemCraft on GitHub"
          className="h-8 w-8 rounded-md flex items-center justify-center text-[var(--sc-muted)] hover:text-[var(--sc-text)] hover:bg-[var(--sc-card)] transition-colors"
        >
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
            <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
          </svg>
        </a>

        <Button
          size="icon"
          variant="ghost"
          onClick={() => setRightSidebarOpen(!rightSidebarOpen)}
          title="Toggle Properties & Learning Panel"
        >
          <PanelRight className="w-4 h-4" />
        </Button>
      </div>

      <Modal
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        title="Share Architecture Diagram"
        description="Copy the portable SystemCraft JSON specification to share with teammates or import into another studio."
      >
        <div className="space-y-3">
          <p className="text-xs text-[var(--sc-muted)]">
            Diagrams are stored locally in your browser. Share by copying the JSON below or exporting as PNG/SVG/PDF.
          </p>
          <div className="flex items-center gap-2">
            <Button variant="primary" onClick={handleCopyShareJson} className="w-full">
              {copiedShare ? (
                <>
                  <Check className="w-4 h-4" />
                  Copied Diagram JSON!
                </>
              ) : (
                <>
                  <Share2 className="w-4 h-4" />
                  Copy Diagram JSON to Clipboard
                </>
              )}
            </Button>
          </div>
        </div>
      </Modal>
    </header>
  );
};
