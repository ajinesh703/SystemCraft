import React, { useCallback, useEffect, useRef } from 'react';
import { useDiagramStore } from '../../store';
import { TrashIcon, DuplicateIcon } from '../../icons/toolbar';

const ContextMenu: React.FC = () => {
  const { contextMenu, setContextMenu, deleteSelected, duplicateSelected, nodes, edges, updateNodeData, updateEdgeData } = useDiagramStore();
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setContextMenu(null);
      }
    };
    if (contextMenu) {
      document.addEventListener('mousedown', handleClick);
    }
    return () => document.removeEventListener('mousedown', handleClick);
  }, [contextMenu, setContextMenu]);

  const handleDelete = useCallback(() => {
    if (contextMenu?.nodeId) {
      const nodeId = contextMenu.nodeId;
      useDiagramStore.getState().pushHistory();
      useDiagramStore.setState((state) => ({
        nodes: state.nodes.filter((n) => n.id !== nodeId),
        edges: state.edges.filter((e) => e.source !== nodeId && e.target !== nodeId),
      }));
    } else if (contextMenu?.edgeId) {
      const edgeId = contextMenu.edgeId;
      useDiagramStore.getState().pushHistory();
      useDiagramStore.setState((state) => ({
        edges: state.edges.filter((e) => e.id !== edgeId),
      }));
    } else {
      deleteSelected();
    }
    setContextMenu(null);
  }, [contextMenu, deleteSelected, setContextMenu]);

  const handleDuplicate = useCallback(() => {
    if (contextMenu?.nodeId) {
      const node = nodes.find((n) => n.id === contextMenu.nodeId);
      if (node) {
        const newNode = {
          ...node,
          id: `node-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          position: { x: node.position.x + 40, y: node.position.y + 40 },
          selected: false,
        };
        useDiagramStore.getState().pushHistory();
        useDiagramStore.setState((state) => ({ nodes: [...state.nodes, newNode] }));
      }
    } else {
      duplicateSelected();
    }
    setContextMenu(null);
  }, [contextMenu, nodes, duplicateSelected, setContextMenu]);

  const handleBringToFront = useCallback(() => {
    if (contextMenu?.nodeId) {
      const nodeId = contextMenu.nodeId;
      useDiagramStore.setState((state) => {
        const node = state.nodes.find((n) => n.id === nodeId);
        if (!node) return state;
        return {
          nodes: [...state.nodes.filter((n) => n.id !== nodeId), node],
        };
      });
    }
    setContextMenu(null);
  }, [contextMenu, setContextMenu]);

  const handleSendToBack = useCallback(() => {
    if (contextMenu?.nodeId) {
      const nodeId = contextMenu.nodeId;
      useDiagramStore.setState((state) => {
        const node = state.nodes.find((n) => n.id === nodeId);
        if (!node) return state;
        return {
          nodes: [node, ...state.nodes.filter((n) => n.id !== nodeId)],
        };
      });
    }
    setContextMenu(null);
  }, [contextMenu, setContextMenu]);

  const handleColorChange = useCallback(
    (color: string) => {
      if (contextMenu?.nodeId) {
        updateNodeData(contextMenu.nodeId, { color });
      }
      setContextMenu(null);
    },
    [contextMenu, updateNodeData, setContextMenu]
  );

  if (!contextMenu) return null;

  const colors = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899', '#06B6D4', '#84CC16'];

  return (
    <div
      ref={menuRef}
      className="context-menu"
      style={{ left: contextMenu.x, top: contextMenu.y }}
    >
      {(contextMenu.nodeId || contextMenu.edgeId) && (
        <>
          <button className="context-menu-item" onClick={handleDuplicate}>
            <DuplicateIcon size={14} />
            <span>Duplicate</span>
            <span className="shortcut">Ctrl+D</span>
          </button>
          <button className="context-menu-item" onClick={handleDelete}>
            <TrashIcon size={14} />
            <span>Delete</span>
            <span className="shortcut">Del</span>
          </button>
        </>
      )}
      {contextMenu.nodeId && (
        <>
          <div className="context-menu-divider" />
          <button className="context-menu-item" onClick={handleBringToFront}>
            <span style={{ width: 14 }}>↑</span>
            <span>Bring to Front</span>
          </button>
          <button className="context-menu-item" onClick={handleSendToBack}>
            <span style={{ width: 14 }}>↓</span>
            <span>Send to Back</span>
          </button>
          <div className="context-menu-divider" />
          <div className="context-menu-colors">
            <span className="color-label">Color</span>
            <div className="color-swatches">
              {colors.map((color) => (
                <button
                  key={color}
                  className="color-swatch"
                  style={{ backgroundColor: color }}
                  onClick={() => handleColorChange(color)}
                />
              ))}
            </div>
          </div>
        </>
      )}
      {!contextMenu.nodeId && !contextMenu.edgeId && (
        <>
          <button className="context-menu-item" onClick={() => { useDiagramStore.getState().selectAll(); setContextMenu(null); }}>
            <span style={{ width: 14 }}>⬜</span>
            <span>Select All</span>
            <span className="shortcut">Ctrl+A</span>
          </button>
          <button className="context-menu-item" onClick={() => { duplicateSelected(); setContextMenu(null); }}>
            <DuplicateIcon size={14} />
            <span>Paste</span>
            <span className="shortcut">Ctrl+V</span>
          </button>
          <div className="context-menu-divider" />
          <button className="context-menu-item danger" onClick={handleDelete}>
            <TrashIcon size={14} />
            <span>Delete Selected</span>
          </button>
        </>
      )}
    </div>
  );
};

export default ContextMenu;
