import { create } from 'zustand';
import {
  Node,
  Edge,
  Connection,
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
  NodeChange,
  EdgeChange,
  MarkerType,
} from '@xyflow/react';
import {
  ToolType,
  DrawStroke,
  DrawnShape,
  HistoryEntry,
  EdgeStyleType,
  ArrowType,
  LineStyleType,
} from './types';

interface DiagramState {
  // Canvas state
  nodes: Node[];
  edges: Edge[];
  strokes: DrawStroke[];
  shapes: DrawnShape[];

  // Tool state
  activeTool: ToolType;
  drawColor: string;
  drawWidth: number;
  selectedColor: string;

  // Edge creation defaults
  defaultEdgeStyle: EdgeStyleType;
  defaultArrowType: ArrowType;
  defaultLineStyle: LineStyleType;

  // UI state
  sidebarOpen: boolean;
  contextMenu: { x: number; y: number; nodeId?: string; edgeId?: string } | null;
  selectedShapeType: string;

  // History
  history: HistoryEntry[];
  historyIndex: number;
  maxHistory: number;

  // Actions
  setNodes: (nodes: Node[]) => void;
  setEdges: (edges: Edge[]) => void;
  onNodesChange: (changes: NodeChange[]) => void;
  onEdgesChange: (changes: EdgeChange[]) => void;
  onConnect: (connection: Connection) => void;
  addNode: (node: Node) => void;
  updateNodeData: (nodeId: string, data: Partial<Record<string, unknown>>) => void;
  deleteSelected: () => void;
  duplicateSelected: () => void;
  selectAll: () => void;
  deselectAll: () => void;
  setActiveTool: (tool: ToolType) => void;
  setDrawColor: (color: string) => void;
  setDrawWidth: (width: number) => void;
  setSelectedColor: (color: string) => void;
  addStroke: (stroke: DrawStroke) => void;
  removeStroke: (id: string) => void;
  addShape: (shape: DrawnShape) => void;
  updateShape: (id: string, updates: Partial<DrawnShape>) => void;
  removeShape: (id: string) => void;
  setSidebarOpen: (open: boolean) => void;
  setContextMenu: (menu: { x: number; y: number; nodeId?: string; edgeId?: string } | null) => void;
  setSelectedShapeType: (type: string) => void;
  setDefaultEdgeStyle: (style: EdgeStyleType) => void;
  setDefaultArrowType: (type: ArrowType) => void;
  setDefaultLineStyle: (style: LineStyleType) => void;
  updateEdgeData: (edgeId: string, data: Partial<Record<string, unknown>>) => void;
  updateEdgeLabel: (edgeId: string, label: string) => void;
  undo: () => void;
  redo: () => void;
  pushHistory: () => void;
  clearCanvas: () => void;
  loadTemplate: (nodes: Node[], edges: Edge[]) => void;
  importJSON: (data: { nodes: Node[]; edges: Edge[]; strokes?: DrawStroke[]; shapes?: DrawnShape[] }) => void;
}

const createHistoryEntry = (state: Pick<DiagramState, 'nodes' | 'edges' | 'strokes' | 'shapes'>): HistoryEntry => ({
  nodes: JSON.parse(JSON.stringify(state.nodes)),
  edges: JSON.parse(JSON.stringify(state.edges)),
  strokes: JSON.parse(JSON.stringify(state.strokes)),
  shapes: JSON.parse(JSON.stringify(state.shapes)),
});

export const useDiagramStore = create<DiagramState>((set, get) => ({
  nodes: [],
  edges: [],
  strokes: [],
  shapes: [],
  activeTool: 'select',
  drawColor: '#ffffff',
  drawWidth: 2,
  selectedColor: '#3B82F6',
  defaultEdgeStyle: 'smoothstep',
  defaultArrowType: 'one-way',
  defaultLineStyle: 'solid',
  sidebarOpen: true,
  contextMenu: null,
  selectedShapeType: 'rectangle',
  history: [],
  historyIndex: -1,
  maxHistory: 50,

  setNodes: (nodes) => set({ nodes }),
  setEdges: (edges) => set({ edges }),

  onNodesChange: (changes) => {
    set((state) => ({
      nodes: applyNodeChanges(changes, state.nodes),
    }));
  },

  onEdgesChange: (changes) => {
    set((state) => ({
      edges: applyEdgeChanges(changes, state.edges),
    }));
  },

  onConnect: (connection) => {
    const state = get();
    const newEdge: Edge = {
      ...connection,
      id: `e-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      type: state.defaultEdgeStyle,
      animated: state.defaultLineStyle === 'dashed',
      label: '',
      markerEnd: state.defaultArrowType !== 'none' ? { type: MarkerType.ArrowClosed, width: 16, height: 16 } : undefined,
      markerStart: state.defaultArrowType === 'two-way' ? { type: MarkerType.ArrowClosed, width: 16, height: 16 } : undefined,
      style: {
        stroke: '#94a3b8',
        strokeWidth: 2,
        ...(state.defaultLineStyle === 'dashed' ? { strokeDasharray: '8 4' } : {}),
      },
      data: {
        edgeStyle: state.defaultLineStyle,
        arrowType: state.defaultArrowType,
      },
    };
    state.pushHistory();
    set((s) => ({
      edges: addEdge(newEdge, s.edges),
    }));
  },

  addNode: (node) => {
    const state = get();
    state.pushHistory();
    set((s) => ({ nodes: [...s.nodes, node] }));
  },

  updateNodeData: (nodeId, data) => {
    set((state) => ({
      nodes: state.nodes.map((n) =>
        n.id === nodeId ? { ...n, data: { ...n.data, ...data } } : n
      ),
    }));
  },

  deleteSelected: () => {
    const state = get();
    state.pushHistory();
    const selectedNodeIds = state.nodes.filter((n) => n.selected).map((n) => n.id);
    set((s) => ({
      nodes: s.nodes.filter((n) => !n.selected && !selectedNodeIds.includes(n.parentId || '')),
      edges: s.edges.filter(
        (e) => !e.selected && !selectedNodeIds.includes(e.source) && !selectedNodeIds.includes(e.target)
      ),
    }));
  },

  duplicateSelected: () => {
    const state = get();
    state.pushHistory();
    const selectedNodes = state.nodes.filter((n) => n.selected);
    const newNodes = selectedNodes.map((n) => ({
      ...n,
      id: `node-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      position: { x: n.position.x + 40, y: n.position.y + 40 },
      selected: false,
    }));
    set((s) => ({ nodes: [...s.nodes, ...newNodes] }));
  },

  selectAll: () => {
    set((state) => ({
      nodes: state.nodes.map((n) => ({ ...n, selected: true })),
      edges: state.edges.map((e) => ({ ...e, selected: true })),
    }));
  },

  deselectAll: () => {
    set((state) => ({
      nodes: state.nodes.map((n) => ({ ...n, selected: false })),
      edges: state.edges.map((e) => ({ ...e, selected: false })),
    }));
  },

  setActiveTool: (tool) => set({ activeTool: tool }),
  setDrawColor: (color) => set({ drawColor: color }),
  setDrawWidth: (width) => set({ drawWidth: width }),
  setSelectedColor: (color) => set({ selectedColor: color }),

  addStroke: (stroke) => {
    const state = get();
    state.pushHistory();
    set((s) => ({ strokes: [...s.strokes, stroke] }));
  },

  removeStroke: (id) => {
    set((s) => ({ strokes: s.strokes.filter((stroke) => stroke.id !== id) }));
  },

  addShape: (shape) => {
    const state = get();
    state.pushHistory();
    set((s) => ({ shapes: [...s.shapes, shape] }));
  },

  updateShape: (id, updates) => {
    set((s) => ({
      shapes: s.shapes.map((shape) =>
        shape.id === id ? { ...shape, ...updates } : shape
      ),
    }));
  },

  removeShape: (id) => {
    set((s) => ({ shapes: s.shapes.filter((shape) => shape.id !== id) }));
  },

  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  setContextMenu: (menu) => set({ contextMenu: menu }),
  setSelectedShapeType: (type) => set({ selectedShapeType: type }),
  setDefaultEdgeStyle: (style) => set({ defaultEdgeStyle: style }),
  setDefaultArrowType: (type) => set({ defaultArrowType: type }),
  setDefaultLineStyle: (style) => set({ defaultLineStyle: style }),

  updateEdgeData: (edgeId, data) => {
    set((state) => ({
      edges: state.edges.map((e) =>
        e.id === edgeId ? { ...e, data: { ...e.data, ...data } } : e
      ),
    }));
  },

  updateEdgeLabel: (edgeId, label) => {
    set((state) => ({
      edges: state.edges.map((e) =>
        e.id === edgeId ? { ...e, label } : e
      ),
    }));
  },

  undo: () => {
    const state = get();
    if (state.historyIndex < 0) return;
    const entry = state.history[state.historyIndex];
    set({
      nodes: JSON.parse(JSON.stringify(entry.nodes)),
      edges: JSON.parse(JSON.stringify(entry.edges)),
      strokes: JSON.parse(JSON.stringify(entry.strokes)),
      shapes: JSON.parse(JSON.stringify(entry.shapes)),
      historyIndex: state.historyIndex - 1,
    });
  },

  redo: () => {
    const state = get();
    if (state.historyIndex >= state.history.length - 2) return;
    const entry = state.history[state.historyIndex + 2];
    if (!entry) return;
    set({
      nodes: JSON.parse(JSON.stringify(entry.nodes)),
      edges: JSON.parse(JSON.stringify(entry.edges)),
      strokes: JSON.parse(JSON.stringify(entry.strokes)),
      shapes: JSON.parse(JSON.stringify(entry.shapes)),
      historyIndex: state.historyIndex + 1,
    });
  },

  pushHistory: () => {
    const state = get();
    const entry = createHistoryEntry(state);
    const newHistory = state.history.slice(0, state.historyIndex + 1);
    newHistory.push(entry);
    if (newHistory.length > state.maxHistory) {
      newHistory.shift();
    }
    set({
      history: newHistory,
      historyIndex: newHistory.length - 1,
    });
  },

  clearCanvas: () => {
    const state = get();
    state.pushHistory();
    set({ nodes: [], edges: [], strokes: [], shapes: [] });
  },

  loadTemplate: (nodes, edges) => {
    const state = get();
    state.pushHistory();
    set({ nodes, edges, strokes: [], shapes: [] });
  },

  importJSON: (data) => {
    const state = get();
    state.pushHistory();
    set({
      nodes: data.nodes || [],
      edges: data.edges || [],
      strokes: data.strokes || [],
      shapes: data.shapes || [],
    });
  },
}));
