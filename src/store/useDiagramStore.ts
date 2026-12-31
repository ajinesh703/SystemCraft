import { create } from 'zustand';
import {
  addEdge,
  applyEdgeChanges,
  applyNodeChanges,
  type Connection,
  type EdgeChange,
  type NodeChange,
} from '@xyflow/react';
import dagre from '@dagrejs/dagre';
import type {
  AppPage,
  ArchitectureTemplate,
  ArrowDirection,
  ConnectionType,
  DiagramProject,
  DrawTool,
  LineStyle,
  ShapeType,
  SystemEdge,
  SystemEdgeData,
  SystemElementDef,
  SystemNode,
  SystemNodeData,
} from '@/types/diagram';
import { getElementDef } from '@/data/elements';
import { ARCHITECTURE_TEMPLATES } from '@/data/templates';
import { generateId } from '@/lib/utils';

const PROJECTS_KEY = 'systemcraft_projects_v1';
const FAVORITES_KEY = 'systemcraft_favorites_v1';
const RECENTS_KEY = 'systemcraft_recents_v1';
const CUSTOM_ELEMENTS_KEY = 'systemcraft_custom_elements_v1';

interface HistorySnapshot {
  nodes: SystemNode[];
  edges: SystemEdge[];
}

interface EdgeStylePreset extends Record<string, unknown> {
  connectionType: ConnectionType;
  color: string;
  thickness: number;
  lineStyle: LineStyle;
  direction: ArrowDirection;
}

export const CONNECTION_DEFAULTS: Record<ConnectionType, EdgeStylePreset> = {
  'solid-arrow': {
    connectionType: 'solid-arrow',
    color: '#c6ae79',
    thickness: 2,
    lineStyle: 'solid',
    direction: 'forward',
  },
  'dashed-arrow': {
    connectionType: 'dashed-arrow',
    color: '#06B6D4',
    thickness: 2,
    lineStyle: 'dashed',
    direction: 'forward',
  },
  'dotted-line': {
    connectionType: 'dotted-line',
    color: '#94A3B8',
    thickness: 2,
    lineStyle: 'dotted',
    direction: 'none',
  },
  'bidirectional-arrow': {
    connectionType: 'bidirectional-arrow',
    color: '#22C55E',
    thickness: 2,
    lineStyle: 'solid',
    direction: 'both',
  },
  'no-arrow': {
    connectionType: 'no-arrow',
    color: '#64748B',
    thickness: 2,
    lineStyle: 'solid',
    direction: 'none',
  },
  'thick-arrow': {
    connectionType: 'thick-arrow',
    color: '#F59E0B',
    thickness: 4,
    lineStyle: 'solid',
    direction: 'forward',
  },
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore quota errors
  }
}

function cloneSnapshot(nodes: SystemNode[], edges: SystemEdge[]): HistorySnapshot {
  return {
    nodes: JSON.parse(JSON.stringify(nodes)),
    edges: JSON.parse(JSON.stringify(edges)),
  };
}

interface DiagramStore {
  // Navigation & UI
  currentPage: AppPage;
  setCurrentPage: (page: AppPage) => void;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  showGrid: boolean;
  toggleGrid: () => void;
  snapToGrid: boolean;
  toggleSnapToGrid: () => void;
  showMiniMap: boolean;
  toggleMiniMap: () => void;
  symbolOnlyMode: boolean;
  toggleSymbolOnlyMode: () => void;
  drawTool: DrawTool;
  setDrawTool: (tool: DrawTool) => void;
  leftSidebarOpen: boolean;
  setLeftSidebarOpen: (open: boolean) => void;
  rightSidebarOpen: boolean;
  setRightSidebarOpen: (open: boolean) => void;
  rightTab: 'properties' | 'learn';
  setRightTab: (tab: 'properties' | 'learn') => void;
  selectedLearningElementId: string;
  setSelectedLearningElementId: (id: string) => void;
  activeConnectionType: ConnectionType;
  setActiveConnectionType: (t: ConnectionType) => void;
  lastSavedAt: number | null;
  commandOpen: boolean;
  setCommandOpen: (open: boolean) => void;

  // Project state
  projectId: string;
  projectName: string;
  setProjectName: (name: string) => void;
  projects: DiagramProject[];
  saveCurrentProject: (silent?: boolean) => void;
  newDiagram: () => void;
  openProject: (id: string) => void;
  duplicateProject: (id: string) => void;
  deleteProject: (id: string) => void;
  renameProject: (id: string, name: string) => void;
  importProjectJson: (jsonStr: string) => { ok: boolean; error?: string };
  exportProjectJson: () => string;
  loadTemplate: (template: ArchitectureTemplate) => void;

  // Canvas state
  nodes: SystemNode[];
  edges: SystemEdge[];
  clipboard: SystemNode[];
  past: HistorySnapshot[];
  future: HistorySnapshot[];
  pushHistory: () => void;
  undo: () => void;
  redo: () => void;

  onNodesChange: (changes: NodeChange<SystemNode>[]) => void;
  onEdgesChange: (changes: EdgeChange<SystemEdge>[]) => void;
  onConnect: (connection: Connection) => void;

  addElementNode: (
    elementId: string,
    position: { x: number; y: number },
    customDef?: SystemElementDef
  ) => void;
  addShapeNode: (
    shapeType: ShapeType,
    position: { x: number; y: number },
    width: number,
    height: number
  ) => void;
  addFreehandNode: (
    svgPath: string,
    position: { x: number; y: number },
    width: number,
    height: number
  ) => void;
  updateNodeData: (nodeId: string, patch: Partial<SystemNodeData>) => void;
  updateNodeDimensions: (nodeId: string, width: number, height: number) => void;
  resetNodeProperties: (nodeId: string) => void;
  updateEdgeData: (edgeId: string, patch: Partial<SystemEdgeData>) => void;
  resetEdgeProperties: (edgeId: string) => void;

  deleteSelected: () => void;
  duplicateSelected: () => void;
  copySelected: () => void;
  pasteClipboard: () => void;
  selectAll: () => void;
  groupSelected: () => void;
  ungroupSelected: () => void;
  alignSelected: (alignment: 'left' | 'center' | 'right' | 'top' | 'middle' | 'bottom') => void;
  distributeSelected: (axis: 'horizontal' | 'vertical') => void;
  autoLayout: (direction?: 'LR' | 'TB') => void;

  // Library preferences
  favoriteIds: string[];
  toggleFavorite: (id: string) => void;
  recentIds: string[];
  recordRecent: (id: string) => void;
  customElements: SystemElementDef[];
  addCustomElement: (el: SystemElementDef) => void;
}

const initialTemplate = ARCHITECTURE_TEMPLATES[0];
const initialProjectId = generateId('proj');

export const useDiagramStore = create<DiagramStore>((set, get) => ({
  currentPage: 'landing',
  setCurrentPage: (page) => set({ currentPage: page }),

  theme: 'dark',
  toggleTheme: () =>
    set((s) => {
      const next = s.theme === 'dark' ? 'light' : 'dark';
      if (typeof document !== 'undefined') {
        document.documentElement.classList.toggle('dark', next === 'dark');
      }
      return { theme: next };
    }),

  showGrid: true,
  toggleGrid: () => set((s) => ({ showGrid: !s.showGrid })),
  snapToGrid: true,
  toggleSnapToGrid: () => set((s) => ({ snapToGrid: !s.snapToGrid })),
  showMiniMap: true,
  toggleMiniMap: () => set((s) => ({ showMiniMap: !s.showMiniMap })),
  symbolOnlyMode: true,
  toggleSymbolOnlyMode: () => set((s) => ({ symbolOnlyMode: !s.symbolOnlyMode })),
  drawTool: 'select',
  setDrawTool: (tool) => set({ drawTool: tool }),
  leftSidebarOpen: true,
  setLeftSidebarOpen: (open) => set({ leftSidebarOpen: open }),
  rightSidebarOpen: true,
  setRightSidebarOpen: (open) => set({ rightSidebarOpen: open }),
  rightTab: 'properties',
  setRightTab: (tab) => set({ rightTab: tab }),
  selectedLearningElementId: 'redis',
  setSelectedLearningElementId: (id) => set({ selectedLearningElementId: id }),
  activeConnectionType: 'solid-arrow',
  setActiveConnectionType: (t) => set({ activeConnectionType: t }),
  lastSavedAt: null,
  commandOpen: false,
  setCommandOpen: (open) => set({ commandOpen: open }),

  projectId: initialProjectId,
  projectName: 'URL Shortener Architecture',
  setProjectName: (name) => set({ projectName: name }),
  projects: readStorage<DiagramProject[]>(PROJECTS_KEY, []),

  saveCurrentProject: () => {
    const { projectId, projectName, nodes, edges, projects } = get();
    const now = Date.now();
    const existing = projects.find((p) => p.id === projectId);
    const updatedProject: DiagramProject = {
      id: projectId,
      name: projectName.trim() || 'Untitled Architecture',
      description: `${nodes.length} components, ${edges.length} connections`,
      nodes: JSON.parse(JSON.stringify(nodes)),
      edges: JSON.parse(JSON.stringify(edges)),
      createdAt: existing?.createdAt ?? now,
      updatedAt: now,
    };
    const nextProjects = existing
      ? projects.map((p) => (p.id === projectId ? updatedProject : p))
      : [updatedProject, ...projects];
    writeStorage(PROJECTS_KEY, nextProjects);
    set({ projects: nextProjects, lastSavedAt: now });
  },

  newDiagram: () => {
    set({
      projectId: generateId('proj'),
      projectName: 'Untitled System Design',
      nodes: [],
      edges: [],
      past: [],
      future: [],
      lastSavedAt: null,
    });
  },

  openProject: (id) => {
    const proj = get().projects.find((p) => p.id === id);
    if (!proj) return;
    set({
      projectId: proj.id,
      projectName: proj.name,
      nodes: JSON.parse(JSON.stringify(proj.nodes)),
      edges: JSON.parse(JSON.stringify(proj.edges)),
      past: [],
      future: [],
      currentPage: 'editor',
      lastSavedAt: proj.updatedAt,
    });
  },

  duplicateProject: (id) => {
    const proj = get().projects.find((p) => p.id === id);
    if (!proj) return;
    const now = Date.now();
    const copy: DiagramProject = {
      ...JSON.parse(JSON.stringify(proj)),
      id: generateId('proj'),
      name: `${proj.name} (Copy)`,
      createdAt: now,
      updatedAt: now,
    };
    const next = [copy, ...get().projects];
    writeStorage(PROJECTS_KEY, next);
    set({ projects: next });
  },

  deleteProject: (id) => {
    const next = get().projects.filter((p) => p.id !== id);
    writeStorage(PROJECTS_KEY, next);
    set({ projects: next });
  },

  renameProject: (id, name) => {
    const next = get().projects.map((p) =>
      p.id === id ? { ...p, name, updatedAt: Date.now() } : p
    );
    writeStorage(PROJECTS_KEY, next);
    set((s) => ({
      projects: next,
      projectName: s.projectId === id ? name : s.projectName,
    }));
  },

  importProjectJson: (jsonStr) => {
    try {
      const parsed = JSON.parse(jsonStr);
      if (!Array.isArray(parsed.nodes) || !Array.isArray(parsed.edges)) {
        return { ok: false, error: 'Invalid diagram JSON: missing nodes or edges arrays.' };
      }
      set({
        projectId: generateId('proj'),
        projectName: typeof parsed.name === 'string' ? parsed.name : 'Imported Diagram',
        nodes: parsed.nodes,
        edges: parsed.edges,
        past: [],
        future: [],
        currentPage: 'editor',
      });
      return { ok: true };
    } catch (err) {
      return { ok: false, error: err instanceof Error ? err.message : 'Failed to parse JSON' };
    }
  },

  exportProjectJson: () => {
    const { projectId, projectName, nodes, edges } = get();
    return JSON.stringify(
      {
        version: '1.0',
        app: 'SystemCraft',
        id: projectId,
        name: projectName,
        exportedAt: new Date().toISOString(),
        nodes,
        edges,
      },
      null,
      2
    );
  },

  loadTemplate: (template) => {
    set({
      projectId: generateId('proj'),
      projectName: template.name,
      nodes: JSON.parse(JSON.stringify(template.nodes)),
      edges: JSON.parse(JSON.stringify(template.edges)),
      past: [],
      future: [],
      currentPage: 'editor',
    });
  },

  nodes: JSON.parse(JSON.stringify(initialTemplate.nodes)),
  edges: JSON.parse(JSON.stringify(initialTemplate.edges)),
  clipboard: [],
  past: [],
  future: [],

  pushHistory: () => {
    const { nodes, edges, past } = get();
    const snap = cloneSnapshot(nodes, edges);
    set({
      past: [...past.slice(-39), snap],
      future: [],
    });
  },

  undo: () => {
    const { past, future, nodes, edges } = get();
    if (past.length === 0) return;
    const prev = past[past.length - 1];
    const current = cloneSnapshot(nodes, edges);
    set({
      nodes: prev.nodes,
      edges: prev.edges,
      past: past.slice(0, -1),
      future: [current, ...future.slice(0, 39)],
    });
  },

  redo: () => {
    const { past, future, nodes, edges } = get();
    if (future.length === 0) return;
    const next = future[0];
    const current = cloneSnapshot(nodes, edges);
    set({
      nodes: next.nodes,
      edges: next.edges,
      past: [...past, current],
      future: future.slice(1),
    });
  },

  onNodesChange: (changes) => {
    const hasSignificant = changes.some(
      (c) => c.type === 'remove' || (c.type === 'position' && c.dragging === false)
    );
    if (hasSignificant) {
      get().pushHistory();
    }
    set((s) => {
      const nextNodes = applyNodeChanges(changes, s.nodes);
      const selected = nextNodes.find((n) => n.selected);
      return {
        nodes: nextNodes,
        selectedLearningElementId: selected?.data?.elementId ?? s.selectedLearningElementId,
      };
    });
  },

  onEdgesChange: (changes) => {
    const hasRemove = changes.some((c) => c.type === 'remove');
    if (hasRemove) get().pushHistory();
    set((s) => ({
      edges: applyEdgeChanges(changes, s.edges),
    }));
  },

  onConnect: (connection) => {
    get().pushHistory();
    const connType = get().activeConnectionType;
    const cfg = CONNECTION_DEFAULTS[connType];
    const newEdge: SystemEdge = {
      ...connection,
      id: generateId('edge'),
      type: 'systemEdge',
      data: {
        ...cfg,
        label: '',
        animated: connType === 'dashed-arrow',
      },
    };
    set((s) => ({
      edges: addEdge(newEdge, s.edges),
    }));
  },

  addElementNode: (elementId, position, customDef) => {
    const def = customDef ?? getElementDef(elementId) ?? get().customElements.find((c) => c.id === elementId);
    if (!def) return;
    get().pushHistory();
    get().recordRecent(def.id);
    const nodeKind = def.nodeKind ?? 'systemNode';
    const newNode: SystemNode = {
      id: generateId('node'),
      type: nodeKind,
      position,
      style:
        def.defaultWidth || def.defaultHeight
          ? { width: def.defaultWidth ?? 190, height: def.defaultHeight ?? 76 }
          : undefined,
      data: {
        elementId: def.id,
        label: def.name,
        description: def.description,
        icon: def.icon,
        category: def.category,
        bgColor: def.defaultColor,
        borderColor: def.defaultBorderColor,
        borderRadius: 10,
        fontSize: 13,
        fontColor: '#F9FAFB',
        notes: '',
        isGroup: nodeKind === 'groupNode',
        isCustom: Boolean(customDef),
      },
    };
    set((s) => ({
      nodes: [...s.nodes.map((n) => ({ ...n, selected: false })), { ...newNode, selected: true }],
      selectedLearningElementId: def.id,
    }));
  },

  addShapeNode: (shapeType, position, width, height) => {
    get().pushHistory();
    const labelMap: Record<ShapeType, string> = {
      rectangle: 'Rectangle',
      circle: 'Circle',
      diamond: 'Decision',
      rounded: 'Rounded Box',
    };
    const newNode: SystemNode = {
      id: generateId('shape'),
      type: 'shapeNode',
      position,
      style: { width: Math.max(48, width), height: Math.max(48, height) },
      data: {
        elementId: `shape-${shapeType}`,
        label: '',
        description: labelMap[shapeType],
        icon: 'SquareDashed',
        category: 'System Architecture Blocks',
        bgColor: 'rgba(99, 102, 241, 0.12)',
        borderColor: '#6366F1',
        borderRadius: shapeType === 'rounded' ? 20 : 6,
        fontSize: 13,
        fontColor: '#F9FAFB',
        notes: '',
        shapeType,
        strokeWidth: 2,
      },
    };
    set((s) => ({
      nodes: [...s.nodes.map((n) => ({ ...n, selected: false })), { ...newNode, selected: true }],
    }));
  },

  addFreehandNode: (svgPath, position, width, height) => {
    get().pushHistory();
    const newNode: SystemNode = {
      id: generateId('draw'),
      type: 'freehandNode',
      position,
      style: { width: Math.max(24, width), height: Math.max(24, height) },
      data: {
        elementId: 'freehand-sketch',
        label: '',
        description: 'Freehand Sketch',
        icon: 'PenTool',
        category: 'System Architecture Blocks',
        bgColor: 'transparent',
        borderColor: '#06B6D4',
        borderRadius: 0,
        fontSize: 13,
        fontColor: '#F9FAFB',
        notes: '',
        svgPath,
        strokeWidth: 3,
      },
    };
    set((s) => ({
      nodes: [...s.nodes.map((n) => ({ ...n, selected: false })), { ...newNode, selected: true }],
    }));
  },

  updateNodeData: (nodeId, patch) => {
    set((s) => ({
      nodes: s.nodes.map((n) =>
        n.id === nodeId ? { ...n, data: { ...n.data, ...patch } } : n
      ),
    }));
  },

  updateNodeDimensions: (nodeId, width, height) => {
    set((s) => ({
      nodes: s.nodes.map((n) =>
        n.id === nodeId
          ? { ...n, style: { ...n.style, width, height }, width, height }
          : n
      ),
    }));
  },

  resetNodeProperties: (nodeId) => {
    const node = get().nodes.find((n) => n.id === nodeId);
    if (!node) return;
    const def = getElementDef(node.data.elementId);
    if (!def) return;
    get().pushHistory();
    get().updateNodeData(nodeId, {
      label: def.name,
      description: def.description,
      icon: def.icon,
      bgColor: def.defaultColor,
      borderColor: def.defaultBorderColor,
      borderRadius: 10,
      fontSize: 13,
      fontColor: '#F9FAFB',
      notes: '',
    });
  },

  updateEdgeData: (edgeId, patch) => {
    set((s) => ({
      edges: s.edges.map((e): SystemEdge => {
        if (e.id !== edgeId) return e;
        const base: SystemEdgeData = e.data ?? {
          ...CONNECTION_DEFAULTS['solid-arrow'],
          label: '',
          animated: false,
        };
        return {
          ...e,
          data: { ...base, ...patch },
        };
      }),
    }));
  },

  resetEdgeProperties: (edgeId) => {
    get().pushHistory();
    get().updateEdgeData(edgeId, {
      ...CONNECTION_DEFAULTS['solid-arrow'],
      label: '',
      animated: false,
    });
  },

  deleteSelected: () => {
    const { nodes, edges } = get();
    const selectedNodeIds = new Set(nodes.filter((n) => n.selected).map((n) => n.id));
    const selectedEdgeIds = new Set(edges.filter((e) => e.selected).map((e) => e.id));
    if (selectedNodeIds.size === 0 && selectedEdgeIds.size === 0) return;
    get().pushHistory();
    set({
      nodes: nodes.filter((n) => !selectedNodeIds.has(n.id)),
      edges: edges.filter(
        (e) =>
          !selectedEdgeIds.has(e.id) &&
          !selectedNodeIds.has(e.source) &&
          !selectedNodeIds.has(e.target)
      ),
    });
  },

  duplicateSelected: () => {
    const selected = get().nodes.filter((n) => n.selected);
    if (selected.length === 0) return;
    get().pushHistory();
    const clones: SystemNode[] = selected.map((n) => ({
      ...JSON.parse(JSON.stringify(n)),
      id: generateId('node'),
      position: { x: n.position.x + 36, y: n.position.y + 36 },
      selected: true,
    }));
    set((s) => ({
      nodes: [...s.nodes.map((n) => ({ ...n, selected: false })), ...clones],
    }));
  },

  copySelected: () => {
    const selected = get().nodes.filter((n) => n.selected);
    if (selected.length === 0) return;
    set({ clipboard: JSON.parse(JSON.stringify(selected)) });
  },

  pasteClipboard: () => {
    const { clipboard } = get();
    if (clipboard.length === 0) return;
    get().pushHistory();
    const pasted: SystemNode[] = clipboard.map((n) => ({
      ...JSON.parse(JSON.stringify(n)),
      id: generateId('node'),
      position: { x: n.position.x + 48, y: n.position.y + 48 },
      selected: true,
    }));
    set((s) => ({
      nodes: [...s.nodes.map((n) => ({ ...n, selected: false })), ...pasted],
    }));
  },

  selectAll: () => {
    set((s) => ({
      nodes: s.nodes.map((n) => ({ ...n, selected: true })),
      edges: s.edges.map((e) => ({ ...e, selected: true })),
    }));
  },

  groupSelected: () => {
    const selected = get().nodes.filter((n) => n.selected && n.type !== 'groupNode');
    if (selected.length < 2) return;
    get().pushHistory();

    const padding = 44;
    const minX = Math.min(...selected.map((n) => n.position.x)) - padding;
    const minY = Math.min(...selected.map((n) => n.position.y)) - padding - 16;
    const maxX = Math.max(
      ...selected.map((n) => n.position.x + (Number(n.style?.width) || n.measured?.width || 190))
    ) + padding;
    const maxY = Math.max(
      ...selected.map((n) => n.position.y + (Number(n.style?.height) || n.measured?.height || 76))
    ) + padding;

    const groupId = generateId('group');
    const groupNode: SystemNode = {
      id: groupId,
      type: 'groupNode',
      position: { x: minX, y: minY },
      style: { width: maxX - minX, height: maxY - minY },
      zIndex: -1,
      data: {
        elementId: 'custom-group',
        label: 'Service Group',
        description: 'Grouped architecture components',
        icon: 'LayoutGrid',
        category: 'System Architecture Blocks',
        bgColor: 'rgba(99, 102, 241, 0.06)',
        borderColor: '#6366F1',
        borderRadius: 12,
        fontSize: 13,
        fontColor: '#F9FAFB',
        notes: '',
        isGroup: true,
      },
    };

    const selectedSet = new Set(selected.map((n) => n.id));
    set((s) => ({
      nodes: [
        groupNode,
        ...s.nodes.map((n) =>
          selectedSet.has(n.id)
            ? {
                ...n,
                parentId: groupId,
                position: { x: n.position.x - minX, y: n.position.y - minY },
                selected: false,
              }
            : n
        ),
      ],
    }));
  },

  ungroupSelected: () => {
    const selectedGroups = get().nodes.filter((n) => n.selected && n.type === 'groupNode');
    if (selectedGroups.length === 0) return;
    get().pushHistory();
    const groupMap = new Map(selectedGroups.map((g) => [g.id, g]));
    set((s) => ({
      nodes: s.nodes
        .filter((n) => !groupMap.has(n.id))
        .map((n) => {
          if (n.parentId && groupMap.has(n.parentId)) {
            const g = groupMap.get(n.parentId)!;
            return {
              ...n,
              parentId: undefined,
              position: {
                x: n.position.x + g.position.x,
                y: n.position.y + g.position.y,
              },
            };
          }
          return n;
        }),
    }));
  },

  alignSelected: (alignment) => {
    const selected = get().nodes.filter((n) => n.selected);
    if (selected.length < 2) return;
    get().pushHistory();

    const getW = (n: SystemNode) => Number(n.style?.width) || n.measured?.width || 190;
    const getH = (n: SystemNode) => Number(n.style?.height) || n.measured?.height || 76;

    const minX = Math.min(...selected.map((n) => n.position.x));
    const maxX = Math.max(...selected.map((n) => n.position.x + getW(n)));
    const midX = (minX + maxX) / 2;

    const minY = Math.min(...selected.map((n) => n.position.y));
    const maxY = Math.max(...selected.map((n) => n.position.y + getH(n)));
    const midY = (minY + maxY) / 2;

    const selIds = new Set(selected.map((n) => n.id));
    set((s) => ({
      nodes: s.nodes.map((n) => {
        if (!selIds.has(n.id)) return n;
        const w = getW(n);
        const h = getH(n);
        let x = n.position.x;
        let y = n.position.y;
        if (alignment === 'left') x = minX;
        if (alignment === 'center') x = midX - w / 2;
        if (alignment === 'right') x = maxX - w;
        if (alignment === 'top') y = minY;
        if (alignment === 'middle') y = midY - h / 2;
        if (alignment === 'bottom') y = maxY - h;
        return { ...n, position: { x, y } };
      }),
    }));
  },

  distributeSelected: (axis) => {
    const selected = get().nodes.filter((n) => n.selected);
    if (selected.length < 3) return;
    get().pushHistory();

    const sorted = [...selected].sort((a, b) =>
      axis === 'horizontal' ? a.position.x - b.position.x : a.position.y - b.position.y
    );
    const first = sorted[0];
    const last = sorted[sorted.length - 1];
    const span =
      axis === 'horizontal'
        ? last.position.x - first.position.x
        : last.position.y - first.position.y;
    const step = span / (sorted.length - 1);

    const posMap = new Map<string, number>();
    sorted.forEach((n, idx) => {
      posMap.set(
        n.id,
        (axis === 'horizontal' ? first.position.x : first.position.y) + step * idx
      );
    });

    set((s) => ({
      nodes: s.nodes.map((n) => {
        if (!posMap.has(n.id)) return n;
        return {
          ...n,
          position:
            axis === 'horizontal'
              ? { ...n.position, x: posMap.get(n.id)! }
              : { ...n.position, y: posMap.get(n.id)! },
        };
      }),
    }));
  },

  autoLayout: (direction = 'LR') => {
    const { nodes, edges } = get();
    if (nodes.length === 0) return;
    get().pushHistory();

    const g = new dagre.graphlib.Graph();
    g.setDefaultEdgeLabel(() => ({}));
    g.setGraph({ rankdir: direction, nodesep: 60, ranksep: 100 });

    const layoutable = nodes.filter((n) => n.type !== 'groupNode' && n.type !== 'annotationNode');
    layoutable.forEach((n) => {
      const w = Number(n.style?.width) || n.measured?.width || 195;
      const h = Number(n.style?.height) || n.measured?.height || 76;
      g.setNode(n.id, { width: w, height: h });
    });

    edges.forEach((e) => {
      if (g.hasNode(e.source) && g.hasNode(e.target)) {
        g.setEdge(e.source, e.target);
      }
    });

    dagre.layout(g);

    set({
      nodes: nodes.map((n) => {
        if (!g.hasNode(n.id)) return n;
        const pos = g.node(n.id);
        const w = Number(n.style?.width) || n.measured?.width || 195;
        const h = Number(n.style?.height) || n.measured?.height || 76;
        return {
          ...n,
          position: {
            x: pos.x - w / 2 + 40,
            y: pos.y - h / 2 + 40,
          },
        };
      }),
    });
  },

  favoriteIds: readStorage<string[]>(FAVORITES_KEY, ['load-balancer', 'redis', 'postgresql', 'apache-kafka', 'api-gateway']),
  toggleFavorite: (id) =>
    set((s) => {
      const exists = s.favoriteIds.includes(id);
      const next = exists ? s.favoriteIds.filter((x) => x !== id) : [id, ...s.favoriteIds];
      writeStorage(FAVORITES_KEY, next);
      return { favoriteIds: next };
    }),

  recentIds: readStorage<string[]>(RECENTS_KEY, []),
  recordRecent: (id) =>
    set((s) => {
      const next = [id, ...s.recentIds.filter((x) => x !== id)].slice(0, 8);
      writeStorage(RECENTS_KEY, next);
      return { recentIds: next };
    }),

  customElements: readStorage<SystemElementDef[]>(CUSTOM_ELEMENTS_KEY, []),
  addCustomElement: (el) =>
    set((s) => {
      const next = [el, ...s.customElements];
      writeStorage(CUSTOM_ELEMENTS_KEY, next);
      return { customElements: next };
    }),
}));
