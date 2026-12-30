import React from 'react';
import { Handle, NodeResizer, Position, type NodeProps } from '@xyflow/react';
import type { SystemNode } from '@/types/diagram';
import { ElementIcon } from '@/components/icons/ElementIcon';
import { useDiagramStore } from '@/store/useDiagramStore';
import { StickyNote } from 'lucide-react';

export const SystemNodeComponent: React.FC<NodeProps<SystemNode>> = ({ data, selected }) => {
  const symbolOnlyMode = useDiagramStore((s) => s.symbolOnlyMode);
  const theme = useDiagramStore((s) => s.theme);
  const showLabel = data.showLabel !== undefined ? data.showLabel : !symbolOnlyMode;
  const showDescription =
    data.showDescription !== undefined ? data.showDescription : !symbolOnlyMode;

  const isLight = theme === 'light';
  const defaultDarkBlues = new Set(['#1E293B', '#0F172A', '#172554', '#1E1B4B', '#083344', '#082F49']);
  const nodeBg = isLight
    ? '#FFFFFF'
    : defaultDarkBlues.has(data.bgColor)
    ? '#111111'
    : data.bgColor || '#111111';
  const nodeBorder = selected
    ? '#06B6D4'
    : isLight
    ? '#18181B'
    : data.borderColor || '#6366F1';
  const nodeTextColor = isLight ? '#09090B' : data.fontColor || '#FAFAFA';

  if (!showLabel) {
    return (
      <div
        title={data.label}
        className="relative w-full h-full min-w-[76px] min-h-[68px] px-2 py-1.5 flex flex-col items-center justify-center gap-1 transition-shadow"
        style={{
          backgroundColor: nodeBg,
          border: `1.5px solid ${nodeBorder}`,
          borderRadius: `${data.borderRadius ?? 12}px`,
          boxShadow: selected
            ? '0 0 0 2px rgba(6, 182, 212, 0.35), 0 8px 20px rgba(0, 0, 0, 0.25)'
            : isLight
            ? '0 2px 8px rgba(0, 0, 0, 0.08)'
            : '0 4px 12px rgba(0, 0, 0, 0.45)',
        }}
      >
        <NodeResizer
          isVisible={selected}
          minWidth={64}
          minHeight={58}
          lineClassName="!border-cyan-400"
          handleClassName="!w-2.5 !h-2.5 !bg-cyan-400 !border-slate-900 !rounded-sm"
        />

        <Handle type="target" position={Position.Left} id="left-t" />
        <Handle type="source" position={Position.Left} id="left-s" />
        <Handle type="target" position={Position.Top} id="top-t" />
        <Handle type="source" position={Position.Top} id="top-s" />
        <Handle type="source" position={Position.Right} id="right-s" />
        <Handle type="target" position={Position.Right} id="right-t" />
        <Handle type="source" position={Position.Bottom} id="bottom-s" />
        <Handle type="target" position={Position.Bottom} id="bottom-t" />

        <div
          className="w-7 h-7 rounded-md flex items-center justify-center shrink-0"
          style={{
            color: data.borderColor || '#6366F1',
          }}
        >
          <ElementIcon name={data.icon} className="w-5 h-5" />
        </div>

        <div
          className="text-[10px] font-medium leading-tight text-center truncate w-full px-0.5"
          style={{ color: nodeTextColor }}
        >
          {data.label}
        </div>

        {data.notes && (
          <span
            title={data.notes}
            className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-amber-500/90 text-slate-950 flex items-center justify-center shadow"
          >
            <StickyNote className="w-2.5 h-2.5" />
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      className="relative w-full h-full min-w-[165px] min-h-[64px] px-3 py-2.5 flex items-center gap-2.5 transition-shadow"
      style={{
        backgroundColor: nodeBg,
        border: `1.5px solid ${nodeBorder}`,
        borderRadius: `${data.borderRadius ?? 10}px`,
        boxShadow: selected
          ? '0 0 0 2px rgba(6, 182, 212, 0.3), 0 8px 20px rgba(0, 0, 0, 0.25)'
          : isLight
          ? '0 2px 8px rgba(0, 0, 0, 0.08)'
          : '0 4px 12px rgba(0, 0, 0, 0.45)',
      }}
    >
      <NodeResizer
        isVisible={selected}
        minWidth={150}
        minHeight={56}
        lineClassName="!border-cyan-400"
        handleClassName="!w-2.5 !h-2.5 !bg-cyan-400 !border-slate-900 !rounded-sm"
      />

      <Handle type="target" position={Position.Left} id="left-t" />
      <Handle type="source" position={Position.Left} id="left-s" />
      <Handle type="target" position={Position.Top} id="top-t" />
      <Handle type="source" position={Position.Top} id="top-s" />
      <Handle type="source" position={Position.Right} id="right-s" />
      <Handle type="target" position={Position.Right} id="right-t" />
      <Handle type="source" position={Position.Bottom} id="bottom-s" />
      <Handle type="target" position={Position.Bottom} id="bottom-t" />

      <div
        className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
        style={{
          backgroundColor: `${data.borderColor || '#6366F1'}22`,
          border: `1px solid ${data.borderColor || '#6366F1'}55`,
          color: data.borderColor || '#6366F1',
        }}
      >
        <ElementIcon name={data.icon} className="w-4 h-4" />
      </div>

      <div className="min-w-0 flex-1">
        <div
          className="font-semibold leading-tight truncate"
          style={{
            fontSize: `${data.fontSize ?? 13}px`,
            color: nodeTextColor,
          }}
        >
          {data.label}
        </div>
        {showDescription && data.description && (
          <div className="text-[10px] text-[var(--sc-muted)] truncate mt-0.5 leading-tight">
            {data.description}
          </div>
        )}
      </div>

      {data.notes && (
        <span
          title={data.notes}
          className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-amber-500/90 text-slate-950 flex items-center justify-center shadow"
        >
          <StickyNote className="w-3 h-3" />
        </span>
      )}
    </div>
  );
};

export const GroupNodeComponent: React.FC<NodeProps<SystemNode>> = ({ data, selected }) => {
  return (
    <div
      className="relative w-full h-full min-w-[240px] min-h-[150px]"
      style={{
        backgroundColor: data.bgColor || 'rgba(99, 102, 241, 0.06)',
        border: `1.5px dashed ${selected ? '#06B6D4' : data.borderColor || '#6366F1'}`,
        borderRadius: `${data.borderRadius ?? 12}px`,
      }}
    >
      <NodeResizer
        isVisible={selected}
        minWidth={220}
        minHeight={140}
        lineClassName="!border-cyan-400"
        handleClassName="!w-2.5 !h-2.5 !bg-cyan-400 !border-slate-900 !rounded-sm"
      />
      <Handle type="target" position={Position.Left} id="left-t" />
      <Handle type="source" position={Position.Right} id="right-s" />
      <Handle type="target" position={Position.Top} id="top-t" />
      <Handle type="source" position={Position.Bottom} id="bottom-s" />

      <div
        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-tl-[10px] rounded-br-lg text-xs font-semibold"
        style={{
          backgroundColor: `${data.borderColor || '#6366F1'}25`,
          color: data.fontColor || '#F9FAFB',
          borderRight: `1px solid ${data.borderColor || '#6366F1'}55`,
          borderBottom: `1px solid ${data.borderColor || '#6366F1'}55`,
        }}
      >
        <ElementIcon name={data.icon} className="w-3.5 h-3.5" />
        <span>{data.label}</span>
      </div>
    </div>
  );
};

export const AnnotationNodeComponent: React.FC<NodeProps<SystemNode>> = ({ data, selected }) => {
  return (
    <div
      className="relative w-full h-full min-w-[180px] min-h-[80px] p-3 flex flex-col gap-1"
      style={{
        backgroundColor: data.bgColor || '#422006',
        border: `1.5px solid ${selected ? '#06B6D4' : data.borderColor || '#F59E0B'}`,
        borderRadius: `${data.borderRadius ?? 8}px`,
        boxShadow: '0 4px 12px rgba(0,0,0,0.25)',
      }}
    >
      <NodeResizer
        isVisible={selected}
        minWidth={160}
        minHeight={72}
        lineClassName="!border-cyan-400"
        handleClassName="!w-2 !h-2 !bg-cyan-400 !border-slate-900"
      />
      <div className="flex items-center gap-1.5 text-amber-400 text-xs font-semibold">
        <StickyNote className="w-3.5 h-3.5 shrink-0" />
        <span className="truncate">{data.label}</span>
      </div>
      <div
        className="text-[11px] leading-snug opacity-90 overflow-hidden"
        style={{ color: data.fontColor || '#FEF3C7', fontSize: `${Math.max(11, (data.fontSize ?? 13) - 2)}px` }}
      >
        {data.description || data.notes || 'Double-click or edit in Properties panel'}
      </div>
    </div>
  );
};

export const TextNodeComponent: React.FC<NodeProps<SystemNode>> = ({ data, selected }) => {
  return (
    <div
      className="px-2 py-1 rounded"
      style={{
        border: selected ? '1px dashed #06B6D4' : '1px dashed transparent',
        color: data.fontColor || '#F9FAFB',
        fontSize: `${data.fontSize ?? 15}px`,
      }}
    >
      <span className="font-semibold">{data.label}</span>
    </div>
  );
};

export const DividerNodeComponent: React.FC<NodeProps<SystemNode>> = ({ data, selected }) => {
  return (
    <div className="w-full h-full min-w-[140px] flex items-center gap-2 px-1">
      <NodeResizer
        isVisible={selected}
        minWidth={120}
        minHeight={20}
        lineClassName="!border-cyan-400"
        handleClassName="!w-2 !h-2 !bg-cyan-400 !border-slate-900"
      />
      <div
        className="flex-1 h-[2px]"
        style={{ backgroundColor: selected ? '#06B6D4' : data.borderColor || '#475569' }}
      />
      {data.label && data.label !== 'Divider' && (
        <span className="text-[11px] font-medium text-slate-400 px-1.5">{data.label}</span>
      )}
      <div
        className="flex-1 h-[2px]"
        style={{ backgroundColor: selected ? '#06B6D4' : data.borderColor || '#475569' }}
      />
    </div>
  );
};

export const ShapeNodeComponent: React.FC<NodeProps<SystemNode>> = ({ data, selected }) => {
  const shapeType = data.shapeType ?? 'rectangle';
  const stroke = selected ? '#06B6D4' : data.borderColor || '#6366F1';
  const fill = data.bgColor || 'rgba(99, 102, 241, 0.12)';
  const strokeWidth = data.strokeWidth ?? 2;

  return (
    <div className="relative w-full h-full min-w-[48px] min-h-[48px] flex items-center justify-center">
      <NodeResizer
        isVisible={selected}
        minWidth={40}
        minHeight={40}
        lineClassName="!border-cyan-400"
        handleClassName="!w-2.5 !h-2.5 !bg-cyan-400 !border-slate-900 !rounded-sm"
      />
      <Handle type="target" position={Position.Left} id="left-t" />
      <Handle type="source" position={Position.Left} id="left-s" />
      <Handle type="target" position={Position.Top} id="top-t" />
      <Handle type="source" position={Position.Top} id="top-s" />
      <Handle type="source" position={Position.Right} id="right-s" />
      <Handle type="target" position={Position.Right} id="right-t" />
      <Handle type="source" position={Position.Bottom} id="bottom-s" />
      <Handle type="target" position={Position.Bottom} id="bottom-t" />

      {shapeType === 'diamond' ? (
        <svg className="w-full h-full overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none">
          <polygon
            points="50,2 98,50 50,98 2,50"
            fill={fill}
            stroke={stroke}
            strokeWidth={strokeWidth}
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      ) : (
        <div
          className="w-full h-full"
          style={{
            backgroundColor: fill,
            border: `${strokeWidth}px solid ${stroke}`,
            borderRadius:
              shapeType === 'circle'
                ? '9999px'
                : shapeType === 'rounded'
                ? `${data.borderRadius ?? 18}px`
                : `${data.borderRadius ?? 4}px`,
          }}
        />
      )}

      {data.label && (
        <span
          className="absolute inset-0 flex items-center justify-center px-2 text-center font-medium pointer-events-none select-none"
          style={{
            color: data.fontColor || '#F9FAFB',
            fontSize: `${data.fontSize ?? 13}px`,
          }}
        >
          {data.label}
        </span>
      )}
    </div>
  );
};

export const FreehandNodeComponent: React.FC<NodeProps<SystemNode>> = ({ data, selected }) => {
  const stroke = selected ? '#06B6D4' : data.borderColor || '#06B6D4';
  const strokeWidth = data.strokeWidth ?? 3;

  return (
    <div
      className="relative w-full h-full min-w-[24px] min-h-[24px]"
      style={{
        outline: selected ? '1px dashed rgba(6, 182, 212, 0.7)' : 'none',
      }}
    >
      <NodeResizer
        isVisible={selected}
        minWidth={24}
        minHeight={24}
        lineClassName="!border-cyan-400"
        handleClassName="!w-2 !h-2 !bg-cyan-400 !border-slate-900"
      />
      <svg
        className="w-full h-full overflow-visible"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <path
          d={data.svgPath || 'M 5 50 L 95 50'}
          fill="none"
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
};

export const NODE_TYPES = {
  systemNode: SystemNodeComponent,
  groupNode: GroupNodeComponent,
  annotationNode: AnnotationNodeComponent,
  textNode: TextNodeComponent,
  dividerNode: DividerNodeComponent,
  shapeNode: ShapeNodeComponent,
  freehandNode: FreehandNodeComponent,
};
