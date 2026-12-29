import React, { useState, useCallback, memo } from 'react';
import { Handle, Position, NodeProps, NodeResizer } from '@xyflow/react';
import { useDiagramStore } from '../../store';

interface GroupNodeData {
  label: string;
  color?: string;
  [key: string]: unknown;
}

const GroupNode: React.FC<NodeProps> = memo(({ id, data, selected }) => {
  const nodeData = data as unknown as GroupNodeData;
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(nodeData.label);
  const updateNodeData = useDiagramStore((s) => s.updateNodeData);
  const color = nodeData.color || '#6366F1';

  const handleDoubleClick = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setIsEditing(true);
    setEditValue(nodeData.label);
  }, [nodeData.label]);

  const handleSubmit = useCallback(() => {
    setIsEditing(false);
    updateNodeData(id, { label: editValue });
  }, [id, editValue, updateNodeData]);

  return (
    <div
      className={`group-node ${selected ? 'selected' : ''}`}
      style={{
        '--group-color': color,
        borderColor: color,
        backgroundColor: `${color}10`,
        width: '100%',
        height: '100%',
      } as React.CSSProperties}
    >
      <NodeResizer
        color={color}
        isVisible={selected}
        minWidth={200}
        minHeight={150}
        handleStyle={{ width: 8, height: 8 }}
      />
      <Handle type="target" position={Position.Top} className="node-handle" id="top" />
      <Handle type="target" position={Position.Left} className="node-handle" id="left" />

      <div className="group-node-header" style={{ borderBottomColor: `${color}40` }}>
        {isEditing ? (
          <input
            className="node-label-input"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onBlur={handleSubmit}
            onKeyDown={(e) => { if (e.key === 'Enter') handleSubmit(); }}
            autoFocus
          />
        ) : (
          <div className="group-node-label" onDoubleClick={handleDoubleClick} style={{ color }}>
            {nodeData.label}
          </div>
        )}
      </div>

      <Handle type="source" position={Position.Bottom} className="node-handle" id="bottom" />
      <Handle type="source" position={Position.Right} className="node-handle" id="right" />
    </div>
  );
});

GroupNode.displayName = 'GroupNode';

export default GroupNode;
