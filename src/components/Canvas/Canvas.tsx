import React, { useCallback, useRef, useMemo, useState } from 'react';
import {
  ReactFlow,
  Background,
  BackgroundVariant,
  Controls,
  MiniMap,
  Node,
  Edge,
  useReactFlow,
  SelectionMode,
  ConnectionMode,
  Panel,
  MarkerType,
  EdgeLabelRenderer,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { useDiagramStore } from '../../store';
import { SystemNode, GroupNode } from '../nodes';
import { DrawLayer } from '../DrawLayer';
import { ContextMenu } from '../ContextMenu';

const nodeTypes = {
  systemNode: SystemNode,
  groupNode: GroupNode,
};

const Canvas: React.FC = () => {
  const {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    addNode,
    activeTool,
    setContextMenu,
    contextMenu,
    pushHistory,
  } = useDiagramStore();

  const { screenToFlowPosition } = useReactFlow();
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const [editingEdgeId, setEditingEdgeId] = useState<string | null>(null);
  const [edgeLabelValue, setEdgeLabelValue] = useState('');

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const type = event.dataTransfer.getData('application/reactflow-type');
      const label = event.dataTransfer.getData('application/reactflow-label');
      const icon = event.dataTransfer.getData('application/reactflow-icon');

      if (!type) return;

      const position = screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const id = `node-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

      if (type === 'groupNode') {
        const newNode: Node = {
          id,
          type: 'groupNode',
          position,
          data: { label: label || 'Group Container', color: '#6366F1' },
          style: { width: 400, height: 300 },
          dragHandle: '.group-node-header',
        };
        addNode(newNode);
      } else {
        const newNode: Node = {
          id,
          type: 'systemNode',
          position,
          data: { label, icon, color: '#3B82F6' },
        };
        addNode(newNode);
      }
    },
    [screenToFlowPosition, addNode]
  );

  const onNodeContextMenu = useCallback(
    (event: React.MouseEvent, node: Node) => {
      event.preventDefault();
      setContextMenu({
        x: event.clientX,
        y: event.clientY,
        nodeId: node.id,
      });
    },
    [setContextMenu]
  );

  const onEdgeContextMenu = useCallback(
    (event: React.MouseEvent, edge: Edge) => {
      event.preventDefault();
      setContextMenu({
        x: event.clientX,
        y: event.clientY,
        edgeId: edge.id,
      });
    },
    [setContextMenu]
  );

  const onPaneContextMenu = useCallback(
    (event: React.MouseEvent | MouseEvent) => {
      event.preventDefault();
      setContextMenu({
        x: (event as MouseEvent).clientX,
        y: (event as MouseEvent).clientY,
      });
    },
    [setContextMenu]
  );

  const onEdgeDoubleClick = useCallback(
    (_event: React.MouseEvent, edge: Edge) => {
      setEditingEdgeId(edge.id);
      setEdgeLabelValue((edge.label as string) || '');
    },
    []
  );

  const handleEdgeLabelSubmit = useCallback(() => {
    if (editingEdgeId) {
      useDiagramStore.getState().updateEdgeLabel(editingEdgeId, edgeLabelValue);
      setEditingEdgeId(null);
    }
  }, [editingEdgeId, edgeLabelValue]);

  const onNodeDragStop = useCallback(
    (_event: any, _node: any) => {
      pushHistory();
    },
    [pushHistory]
  );

  const onPaneClick = useCallback(() => {
    setContextMenu(null);
  }, [setContextMenu]);

  const panOnDrag = activeTool === 'pan' ? [0, 1, 2] : [1, 2];
  const isSelectMode = activeTool === 'select' || activeTool === 'connector';

  const defaultEdgeOptions = useMemo(
    () => ({
      type: 'smoothstep',
      animated: false,
      style: { stroke: '#94a3b8', strokeWidth: 2 },
      markerEnd: { type: MarkerType.ArrowClosed, width: 16, height: 16 },
    }),
    []
  );

  return (
    <div ref={reactFlowWrapper} className="canvas-wrapper">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        onDragOver={onDragOver}
        onDrop={onDrop}
        onNodeContextMenu={onNodeContextMenu}
        onEdgeContextMenu={onEdgeContextMenu}
        onPaneContextMenu={onPaneContextMenu}
        onEdgeDoubleClick={onEdgeDoubleClick}
        onNodeDragStop={onNodeDragStop}
        onPaneClick={onPaneClick}
        defaultEdgeOptions={defaultEdgeOptions}
        connectionMode={ConnectionMode.Loose}
        selectionMode={SelectionMode.Partial}
        panOnDrag={panOnDrag}
        selectionOnDrag={activeTool === 'select'}
        selectNodesOnDrag={activeTool === 'select'}
        nodesDraggable={isSelectMode}
        nodesConnectable={activeTool === 'select' || activeTool === 'connector'}
        elementsSelectable={isSelectMode}
        zoomOnScroll={true}
        zoomOnPinch={true}
        panOnScroll={false}
        fitView
        fitViewOptions={{ padding: 0.3 }}
        minZoom={0.1}
        maxZoom={4}
        snapToGrid={true}
        snapGrid={[15, 15]}
        deleteKeyCode="Delete"
        multiSelectionKeyCode="Shift"
        proOptions={{ hideAttribution: true }}
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={20}
          size={1.5}
          color="#2a2b4a"
        />
        <Controls
          showInteractive={false}
          className="flow-controls"
        />
        <MiniMap
          nodeColor={(node) => {
            const data = node.data as Record<string, unknown>;
            return (data?.color as string) || '#3B82F6';
          }}
          maskColor="rgba(15, 15, 35, 0.8)"
          className="flow-minimap"
          pannable
          zoomable
        />
        <DrawLayer />

        {/* Edge label editor */}
        {editingEdgeId && (
          <Panel position="top-center" className="edge-label-panel">
            <div className="edge-label-editor">
              <input
                value={edgeLabelValue}
                onChange={(e) => setEdgeLabelValue(e.target.value)}
                onBlur={handleEdgeLabelSubmit}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleEdgeLabelSubmit();
                  if (e.key === 'Escape') setEditingEdgeId(null);
                }}
                placeholder="Enter edge label..."
                autoFocus
                className="edge-label-input"
              />
              <button onClick={handleEdgeLabelSubmit} className="edge-label-submit">
                ✓
              </button>
            </div>
          </Panel>
        )}
      </ReactFlow>

      <ContextMenu />
    </div>
  );
};

export default Canvas;
