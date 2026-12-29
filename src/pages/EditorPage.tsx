import React, { useEffect, useRef, useState } from 'react';
import { ReactFlowProvider } from '@xyflow/react';
import { TopToolbar } from '@/components/editor/TopToolbar';
import { LeftElementsSidebar } from '@/components/editor/LeftElementsSidebar';
import { RightInspectorSidebar } from '@/components/editor/RightInspectorSidebar';
import { DiagramCanvas } from '@/components/canvas/DiagramCanvas';
import { ExportModal } from '@/components/editor/ExportModal';
import { useDiagramStore } from '@/store/useDiagramStore';

export const EditorPage: React.FC = () => {
  const canvasWrapperRef = useRef<HTMLDivElement | null>(null);
  const [exportOpen, setExportOpen] = useState(false);
  const { nodes, edges, saveCurrentProject, setCurrentPage } = useDiagramStore();

  // Periodic autosave every 15 seconds when nodes exist
  useEffect(() => {
    const timer = setInterval(() => {
      if (nodes.length > 0) {
        saveCurrentProject(true);
      }
    }, 15000);
    return () => clearInterval(timer);
  }, [nodes.length, saveCurrentProject]);

  return (
    <ReactFlowProvider>
      <div className="h-screen w-screen flex flex-col overflow-hidden bg-[var(--sc-bg)] text-[var(--sc-text)]">
        <TopToolbar onOpenExport={() => setExportOpen(true)} />

        <div className="flex-1 flex min-h-0 overflow-hidden">
          <LeftElementsSidebar />
          <DiagramCanvas canvasWrapperRef={canvasWrapperRef} />
          <RightInspectorSidebar />
        </div>

        {/* Bottom Status Bar */}
        <footer className="h-7 shrink-0 border-t border-[var(--sc-border)] bg-[var(--sc-sidebar)] px-3 flex items-center justify-between text-[11px] text-[var(--sc-muted)]">
          <div className="flex items-center gap-3">
            <span>{nodes.length} nodes</span>
            <span>{edges.length} connections</span>
            <span className="hidden sm:inline">• Drag elements from left or click to add</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setCurrentPage('templates')}
              className="hover:text-[var(--sc-text)] transition-colors"
            >
              Templates
            </button>
            <button
              onClick={() => setCurrentPage('learn')}
              className="hover:text-[var(--sc-text)] transition-colors"
            >
              Learning Center
            </button>
            <button
              onClick={() => setCurrentPage('projects')}
              className="hover:text-[var(--sc-text)] transition-colors"
            >
              My Projects
            </button>
          </div>
        </footer>

        <ExportModal
          open={exportOpen}
          onClose={() => setExportOpen(false)}
          canvasRef={canvasWrapperRef}
        />
      </div>
    </ReactFlowProvider>
  );
};
