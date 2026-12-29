import React, { useState, useCallback, memo } from 'react';
import { Handle, Position, NodeProps, useReactFlow } from '@xyflow/react';
import { useDiagramStore } from '../../store';
import { getIconComponent } from './iconMap';

interface SystemNodeData {
  label: string;
  subtitle?: string;
  icon: string;
  color?: string;
  [key: string]: unknown;
}

const SystemNode: React.FC<NodeProps> = memo(({ id, data, selected }) => {
  const nodeData = data as unknown as SystemNodeData;
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(nodeData.label);
  const [isEditingSubtitle, setIsEditingSubtitle] = useState(false);
  const [subtitleValue, setSubtitleValue] = useState(nodeData.subtitle || '');
  const updateNodeData = useDiagramStore((s) => s.updateNodeData);
  const color = nodeData.color || '#3B82F6';

  const IconComponent = getIconComponent(nodeData.icon);

  const handleDoubleClick = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setIsEditing(true);
    setEditValue(nodeData.label);
  }, [nodeData.label]);

  const handleLabelSubmit = useCallback(() => {
    setIsEditing(false);
    updateNodeData(id, { label: editValue });
  }, [id, editValue, updateNodeData]);

  const handleSubtitleDoubleClick = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setIsEditingSubtitle(true);
    setSubtitleValue(nodeData.subtitle || '');
  }, [nodeData.subtitle]);

  const handleSubtitleSubmit = useCallback(() => {
    setIsEditingSubtitle(false);
    updateNodeData(id, { subtitle: subtitleValue });
  }, [id, subtitleValue, updateNodeData]);

  return (
    <div
      className={`system-node ${selected ? 'selected' : ''}`}
      style={{ '--node-color': color } as React.CSSProperties}
    >
      <Handle type="target" position={Position.Top} className="node-handle" id="top" />
      <Handle type="target" position={Position.Left} className="node-handle" id="left" />

      <div className="node-icon" style={{ color }}>
        {IconComponent && <IconComponent size={28} color={color} />}
      </div>

      {isEditing ? (
        <input
          className="node-label-input"
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onBlur={handleLabelSubmit}
          onKeyDown={(e) => { if (e.key === 'Enter') handleLabelSubmit(); }}
          autoFocus
        />
      ) : (
        <div className="node-label" onDoubleClick={handleDoubleClick}>
          {nodeData.label}
        </div>
      )}

      {isEditingSubtitle ? (
        <input
          className="node-subtitle-input"
          value={subtitleValue}
          onChange={(e) => setSubtitleValue(e.target.value)}
          onBlur={handleSubtitleSubmit}
          onKeyDown={(e) => { if (e.key === 'Enter') handleSubtitleSubmit(); }}
          autoFocus
          placeholder="Add description..."
        />
      ) : (
        <div className="node-subtitle" onDoubleClick={handleSubtitleDoubleClick}>
          {nodeData.subtitle || 'Double-click to add description'}
        </div>
      )}

      <Handle type="source" position={Position.Bottom} className="node-handle" id="bottom" />
      <Handle type="source" position={Position.Right} className="node-handle" id="right" />
    </div>
  );
});

SystemNode.displayName = 'SystemNode';

export default SystemNode;
