import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Background,
  BackgroundVariant,
  Controls,
  MiniMap,
  ReactFlow,
  SelectionMode,
  useReactFlow,
  type OnSelectionChangeParams,
} from '@xyflow/react';
import { useDiagramStore } from '@/store/useDiagramStore';
import { NODE_TYPES } from './CustomNodes';
import { EDGE_TYPES } from './SystemEdge';
import type { ConnectionType, DrawTool, SystemEdge, SystemNode } from '@/types/diagram';
import {
  AlignCenterHorizontal,
  AlignCenterVertical,
  AlignLeft,
  AlignRight,
  BookOpen,
  Circle,
  Copy,
  Diamond,
  GitBranch,
  Group,
  Layers,
  MousePointer,
  Pencil,
  Square,
  Trash2,
  Ungroup,
} from 'lucide-react';

const CONNECTION_TYPES: { id: ConnectionType; label: string; short: string }[] = [
  { id: 'solid-arrow', label: 'Solid Arrow (Standard)', short: 'Solid' },
  { id: 'dashed-arrow', label: 'Dashed Arrow (Async)', short: 'Dashed' },
  { id: 'dotted-line', label: 'Dotted Line (Optional)', short: 'Dotted' },
  { id: 'bidirectional-arrow', label: 'Bidirectional (2-Way)', short: '2-Way' },
  { id: 'no-arrow', label: 'No Arrow (Logical)', short: 'Line' },
  { id: 'thick-arrow', label: 'Thick Arrow (High Volume)', short: 'Thick' },
];

interface ContextMenuState {
  x: number;
  y: number;
  type: 'pane' | 'node' | 'edge';
  targetId?: string;
}

export const DiagramCanvas: React.FC<{
  canvasWrapperRef: React.RefObject<HTMLDivElement>;
}> = ({ canvasWrapperRef }) => {
  const {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    addElementNode,
    addShapeNode,
    addFreehandNode,
    drawTool,
    setDrawTool,
    showGrid,
    snapToGrid,
    showMiniMap,
    theme,
    activeConnectionType,
    setActiveConnectionType,
    undo,
    redo,
    copySelected,
    pasteClipboard,
    duplicateSelected,
    deleteSelected,
    selectAll,
    saveCurrentProject,
    groupSelected,
    ungroupSelected,
    alignSelected,
    distributeSelected,
    autoLayout,
    setRightTab,
    setRightSidebarOpen,
    setSelectedLearningElementId,
    setCommandOpen,
  } = useDiagramStore();

  const { screenToFlowPosition, zoomIn, zoomOut, fitView } = useReactFlow();
  const [contextMenu, setContextMenu] = useState<ContextMenuState | null>(null);
  const [selectedCount, setSelectedCount] = useState(0);
  const lastClickPos = useRef<{ x: number; y: number }>({ x: 200, y: 200 });

  // Interactive shape / freehand drawing state
  const [drawStart, setDrawStart] = useState<{ x: number; y: number } | null>(null);
  const [drawCurrent, setDrawCurrent] = useState<{ x: number; y: number } | null>(null);
  const [freehandPts, setFreehandPts] = useState<{ x: number; y: number }[]>([]);

  const handleDrawPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (drawTool === 'select') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setDrawStart({ x, y });
    setDrawCurrent({ x, y });
    if (drawTool === 'freehand') {
      setFreehandPts([{ x, y }]);
    }
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleDrawPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!drawStart) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setDrawCurrent({ x, y });
    if (drawTool === 'freehand') {
      setFreehandPts((prev) => [...prev, { x, y }]);
    }
  };

  const handleDrawPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!drawStart || !drawCurrent) return;
    const rect = e.currentTarget.getBoundingClientRect();

    if (drawTool === 'freehand' && freehandPts.length > 1) {
      const minX = Math.min(...freehandPts.map((p) => p.x));
      const minY = Math.min(...freehandPts.map((p) => p.y));
      const maxX = Math.max(...freehandPts.map((p) => p.x));
      const maxY = Math.max(...freehandPts.map((p) => p.y));
      const w = Math.max(24, maxX - minX);
      const h = Math.max(24, maxY - minY);

      const flowTopLeft = screenToFlowPosition({ x: rect.left + minX, y: rect.top + minY });
      const flowBottomRight = screenToFlowPosition({ x: rect.left + minX + w, y: rect.top + minY + h });

      const normalizedPath = freehandPts
        .map((p, idx) => {
          const nx = (((p.x - minX) / w) * 100).toFixed(1);
          const ny = (((p.y - minY) / h) * 100).toFixed(1);
          return `${idx === 0 ? 'M' : 'L'} ${nx} ${ny}`;
        })
        .join(' ');

      addFreehandNode(
        normalizedPath,
        flowTopLeft,
        Math.abs(flowBottomRight.x - flowTopLeft.x),
        Math.abs(flowBottomRight.y - flowTopLeft.y)
      );
    } else if (drawTool !== 'freehand' && drawTool !== 'select') {
      const left = Math.min(drawStart.x, drawCurrent.x);
      const top = Math.min(drawStart.y, drawCurrent.y);
      const w = Math.max(60, Math.abs(drawCurrent.x - drawStart.x));
      const h = Math.max(60, Math.abs(drawCurrent.y - drawStart.y));

      const flowTopLeft = screenToFlowPosition({ x: rect.left + left, y: rect.top + top });
      const flowBottomRight = screenToFlowPosition({
        x: rect.left + left + w,
        y: rect.top + top + h,
      });

      addShapeNode(
        drawTool,
        flowTopLeft,
        Math.abs(flowBottomRight.x - flowTopLeft.x),
        Math.abs(flowBottomRight.y - flowTopLeft.y)
      );
      setDrawTool('select');
    }

    setDrawStart(null);
    setDrawCurrent(null);
    setFreehandPts([]);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  const onSelectionChange = useCallback((params: OnSelectionChangeParams) => {
    setSelectedCount(params.nodes.length);
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isEditingText =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen(true);
        return;
      }

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        saveCurrentProject();
        return;
      }

      if (isEditingText) return;

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !e.shiftKey) {
        e.preventDefault();
        undo();
      } else if (
        (e.ctrlKey || e.metaKey) &&
        (e.key.toLowerCase() === 'y' || (e.key.toLowerCase() === 'z' && e.shiftKey))
      ) {
        e.preventDefault();
        redo();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'c') {
        e.preventDefault();
        copySelected();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'v') {
        e.preventDefault();
        pasteClipboard();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'd') {
        e.preventDefault();
        duplicateSelected();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        selectAll();
      } else if (e.key === 'Delete' || e.key === 'Backspace') {
        e.preventDefault();
        deleteSelected();
      } else if ((e.ctrlKey || e.metaKey) && (e.key === '=' || e.key === '+')) {
        e.preventDefault();
        zoomIn();
      } else if ((e.ctrlKey || e.metaKey) && e.key === '-') {
        e.preventDefault();
        zoomOut();
      }
    };

    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [
    undo,
    redo,
    copySelected,
    pasteClipboard,
    duplicateSelected,
    deleteSelected,
    selectAll,
    saveCurrentProject,
    zoomIn,
    zoomOut,
    setCommandOpen,
  ]);

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();
      const elementId = event.dataTransfer.getData('application/systemcraft-element');
      if (!elementId) return;
      const position = screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });
      addElementNode(elementId, position);
    },
    [screenToFlowPosition, addElementNode]
  );

  const handleNodeContextMenu = useCallback(
    (event: React.MouseEvent, node: SystemNode) => {
      event.preventDefault();
      setContextMenu({ x: event.clientX, y: event.clientY, type: 'node', targetId: node.id });
      setSelectedLearningElementId(node.data.elementId);
    },
    [setSelectedLearningElementId]
  );

  const handleEdgeContextMenu = useCallback(
    (event: React.MouseEvent, edge: SystemEdge) => {
      event.preventDefault();
      setContextMenu({ x: event.clientX, y: event.clientY, type: 'edge', targetId: edge.id });
    },
    []
  );

  const handlePaneContextMenu = useCallback((event: MouseEvent | React.MouseEvent) => {
    event.preventDefault();
    lastClickPos.current = { x: event.clientX, y: event.clientY };
    setContextMenu({ x: event.clientX, y: event.clientY, type: 'pane' });
  }, []);

  return (
    <div
      ref={canvasWrapperRef}
      className="relative flex-1 h-full w-full overflow-hidden bg-[var(--sc-bg)]"
      onClick={() => contextMenu && setContextMenu(null)}
    >
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onSelectionChange={onSelectionChange}
        nodeTypes={NODE_TYPES}
        edgeTypes={EDGE_TYPES}
        onDragOver={onDragOver}
        onDrop={onDrop}
        onNodeContextMenu={handleNodeContextMenu}
        onEdgeContextMenu={handleEdgeContextMenu}
        onPaneContextMenu={handlePaneContextMenu}
        snapToGrid={snapToGrid}
        snapGrid={[16, 16]}
        selectionOnDrag
        selectionMode={SelectionMode.Partial}
        panOnScroll
        fitView
        fitViewOptions={{ padding: 0.2 }}
        minZoom={0.15}
        maxZoom={2.5}
        defaultEdgeOptions={{ type: 'systemEdge' }}
        colorMode={theme}
      >
        {showGrid && (
          <Background
            variant={BackgroundVariant.Dots}
            gap={20}
            size={1.2}
            color={theme === 'dark' ? '#262626' : '#a1a1aa'}
          />
        )}
        <Controls position="bottom-left" />
        {showMiniMap && (
          <MiniMap
            position="bottom-right"
            nodeColor={(n) => {
              const data = n.data as { borderColor?: string } | undefined;
              return data?.borderColor || '#6366F1';
            }}
            maskColor={theme === 'dark' ? 'rgba(0, 0, 0, 0.78)' : 'rgba(244, 244, 245, 0.72)'}
          />
        )}
      </ReactFlow>

      {/* Top-Center Floating Drawing & Shapes Toolbar */}
      <div className="absolute top-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1 px-2 py-1 rounded-xl border border-[var(--sc-border)] bg-[var(--sc-sidebar)]/95 backdrop-blur shadow-lg">
        {(
          [
            { id: 'select', label: 'Select / Move', icon: MousePointer },
            { id: 'rectangle', label: 'Draw Rectangle', icon: Square },
            { id: 'circle', label: 'Draw Circle', icon: Circle },
            { id: 'diamond', label: 'Draw Diamond', icon: Diamond },
            { id: 'freehand', label: 'Freehand Draw', icon: Pencil },
          ] as { id: DrawTool; label: string; icon: React.ComponentType<{ className?: string }> }[]
        ).map((tool) => {
          const Icon = tool.icon;
          return (
            <button
              key={tool.id}
              title={tool.label}
              onClick={() => setDrawTool(tool.id)}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                drawTool === tool.id
                  ? 'bg-[#c6ae79] text-[#09090b] shadow-sm'
                  : 'text-[var(--sc-muted)] hover:text-[var(--sc-text)] hover:bg-[var(--sc-card)]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{tool.id === 'select' ? 'Select' : tool.id.charAt(0).toUpperCase() + tool.id.slice(1)}</span>
            </button>
          );
        })}
      </div>

      {/* Interactive Drawing Overlay when a draw tool is active */}
      {drawTool !== 'select' && (
        <div
          onPointerDown={handleDrawPointerDown}
          onPointerMove={handleDrawPointerMove}
          onPointerUp={handleDrawPointerUp}
          className="absolute inset-0 z-10 cursor-crosshair"
        >
          {drawStart && drawCurrent && drawTool !== 'freehand' && (
            <div
              className="absolute border-2 border-cyan-400 bg-indigo-500/15 pointer-events-none"
              style={{
                left: Math.min(drawStart.x, drawCurrent.x),
                top: Math.min(drawStart.y, drawCurrent.y),
                width: Math.abs(drawCurrent.x - drawStart.x),
                height: Math.abs(drawCurrent.y - drawStart.y),
                borderRadius: drawTool === 'circle' ? '9999px' : '6px',
                transform: drawTool === 'diamond' ? 'rotate(45deg)' : undefined,
              }}
            />
          )}
          {drawTool === 'freehand' && freehandPts.length > 1 && (
            <svg className="w-full h-full pointer-events-none">
              <path
                d={freehandPts
                  .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`)
                  .join(' ')}
                fill="none"
                stroke="#06B6D4"
                strokeWidth={3}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </div>
      )}

      {/* Bottom Floating Connector & Alignment Bar */}
      <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex flex-wrap items-center gap-2">
        <div className="pointer-events-auto flex items-center gap-1 px-2 py-1.5 rounded-xl border border-[var(--sc-border)] bg-[var(--sc-sidebar)]/95 backdrop-blur shadow-lg">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--sc-muted)] px-1.5">
            Edge:
          </span>
          {CONNECTION_TYPES.map((ct) => (
            <button
              key={ct.id}
              title={ct.label}
              onClick={() => setActiveConnectionType(ct.id)}
              className={`px-2 py-1 rounded-md text-[11px] font-medium transition-colors ${
                activeConnectionType === ct.id
                  ? 'bg-[#c6ae79] text-[#09090b]'
                  : 'text-[var(--sc-muted)] hover:text-[var(--sc-text)] hover:bg-[var(--sc-card)]'
              }`}
            >
              {ct.short}
            </button>
          ))}
        </div>

        {selectedCount >= 2 && (
          <div className="pointer-events-auto flex items-center gap-1 px-2 py-1.5 rounded-xl border border-[var(--sc-border)] bg-[var(--sc-sidebar)]/95 backdrop-blur shadow-lg">
            <button
              title="Align Left"
              onClick={() => alignSelected('left')}
              className="p-1.5 rounded hover:bg-[var(--sc-card)] text-[var(--sc-muted)] hover:text-[var(--sc-text)]"
            >
              <AlignLeft className="w-3.5 h-3.5" />
            </button>
            <button
              title="Align Center Horizontally"
              onClick={() => alignSelected('center')}
              className="p-1.5 rounded hover:bg-[var(--sc-card)] text-[var(--sc-muted)] hover:text-[var(--sc-text)]"
            >
              <AlignCenterHorizontal className="w-3.5 h-3.5" />
            </button>
            <button
              title="Align Right"
              onClick={() => alignSelected('right')}
              className="p-1.5 rounded hover:bg-[var(--sc-card)] text-[var(--sc-muted)] hover:text-[var(--sc-text)]"
            >
              <AlignRight className="w-3.5 h-3.5" />
            </button>
            <button
              title="Align Middle Vertically"
              onClick={() => alignSelected('middle')}
              className="p-1.5 rounded hover:bg-[var(--sc-card)] text-[var(--sc-muted)] hover:text-[var(--sc-text)]"
            >
              <AlignCenterVertical className="w-3.5 h-3.5" />
            </button>
            {selectedCount >= 3 && (
              <button
                title="Distribute Horizontally"
                onClick={() => distributeSelected('horizontal')}
                className="px-2 py-1 text-[11px] rounded hover:bg-[var(--sc-card)] text-[var(--sc-muted)] hover:text-[var(--sc-text)]"
              >
                Distribute
              </button>
            )}
            <div className="w-px h-4 bg-[var(--sc-border)] mx-0.5" />
            <button
              title="Group Selected"
              onClick={groupSelected}
              className="inline-flex items-center gap-1 px-2 py-1 text-[11px] rounded bg-indigo-500/15 text-indigo-400 hover:bg-indigo-500/25"
            >
              <Group className="w-3.5 h-3.5" />
              Group
            </button>
          </div>
        )}
      </div>

      {/* Right-Click Context Menu */}
      {contextMenu && (
        <div
          style={{ top: contextMenu.y, left: contextMenu.x }}
          className="fixed z-50 w-52 rounded-lg border border-[var(--sc-border)] bg-[var(--sc-sidebar)] shadow-2xl py-1.5 text-xs"
          onClick={(e) => e.stopPropagation()}
        >
          {contextMenu.type === 'node' && (
            <>
              <button
                className="w-full px-3 py-1.5 text-left flex items-center gap-2 hover:bg-[var(--sc-card)] text-[var(--sc-text)]"
                onClick={() => {
                  setRightTab('learn');
                  setRightSidebarOpen(true);
                  setContextMenu(null);
                }}
              >
                <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
                Learn About Component
              </button>
              <button
                className="w-full px-3 py-1.5 text-left flex items-center gap-2 hover:bg-[var(--sc-card)] text-[var(--sc-text)]"
                onClick={() => {
                  duplicateSelected();
                  setContextMenu(null);
                }}
              >
                <Copy className="w-3.5 h-3.5" />
                Duplicate (Ctrl+D)
              </button>
              <button
                className="w-full px-3 py-1.5 text-left flex items-center gap-2 hover:bg-[var(--sc-card)] text-[var(--sc-text)]"
                onClick={() => {
                  groupSelected();
                  setContextMenu(null);
                }}
              >
                <Group className="w-3.5 h-3.5" />
                Group Selected
              </button>
              <button
                className="w-full px-3 py-1.5 text-left flex items-center gap-2 hover:bg-[var(--sc-card)] text-[var(--sc-text)]"
                onClick={() => {
                  ungroupSelected();
                  setContextMenu(null);
                }}
              >
                <Ungroup className="w-3.5 h-3.5" />
                Ungroup
              </button>
              <div className="my-1 border-t border-[var(--sc-border)]" />
              <button
                className="w-full px-3 py-1.5 text-left flex items-center gap-2 hover:bg-red-500/15 text-red-400"
                onClick={() => {
                  deleteSelected();
                  setContextMenu(null);
                }}
              >
                <Trash2 className="w-3.5 h-3.5" />
                Delete
              </button>
            </>
          )}

          {contextMenu.type === 'edge' && (
            <>
              <button
                className="w-full px-3 py-1.5 text-left flex items-center gap-2 hover:bg-[var(--sc-card)] text-[var(--sc-text)]"
                onClick={() => {
                  setRightTab('properties');
                  setRightSidebarOpen(true);
                  setContextMenu(null);
                }}
              >
                <Layers className="w-3.5 h-3.5 text-indigo-400" />
                Edit Connection Style
              </button>
              <button
                className="w-full px-3 py-1.5 text-left flex items-center gap-2 hover:bg-red-500/15 text-red-400"
                onClick={() => {
                  deleteSelected();
                  setContextMenu(null);
                }}
              >
                <Trash2 className="w-3.5 h-3.5" />
                Delete Connection
              </button>
            </>
          )}

          {contextMenu.type === 'pane' && (
            <>
              <button
                className="w-full px-3 py-1.5 text-left flex items-center gap-2 hover:bg-[var(--sc-card)] text-[var(--sc-text)]"
                onClick={() => {
                  pasteClipboard();
                  setContextMenu(null);
                }}
              >
                <Copy className="w-3.5 h-3.5" />
                Paste (Ctrl+V)
              </button>
              <button
                className="w-full px-3 py-1.5 text-left flex items-center gap-2 hover:bg-[var(--sc-card)] text-[var(--sc-text)]"
                onClick={() => {
                  autoLayout('LR');
                  setTimeout(() => fitView({ padding: 0.2 }), 50);
                  setContextMenu(null);
                }}
              >
                <GitBranch className="w-3.5 h-3.5 text-cyan-400" />
                Auto-Layout (Left → Right)
              </button>
              <button
                className="w-full px-3 py-1.5 text-left flex items-center gap-2 hover:bg-[var(--sc-card)] text-[var(--sc-text)]"
                onClick={() => {
                  autoLayout('TB');
                  setTimeout(() => fitView({ padding: 0.2 }), 50);
                  setContextMenu(null);
                }}
              >
                <GitBranch className="w-3.5 h-3.5 text-indigo-400" />
                Auto-Layout (Top → Bottom)
              </button>
              <button
                className="w-full px-3 py-1.5 text-left flex items-center gap-2 hover:bg-[var(--sc-card)] text-[var(--sc-text)]"
                onClick={() => {
                  fitView({ padding: 0.2 });
                  setContextMenu(null);
                }}
              >
                Fit to Screen
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
};
