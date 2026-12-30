import React from 'react';
import {
  BaseEdge,
  EdgeLabelRenderer,
  getSmoothStepPath,
  type EdgeProps,
} from '@xyflow/react';
import type { SystemEdge } from '@/types/diagram';

export const SystemEdgeComponent: React.FC<EdgeProps<SystemEdge>> = ({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  data,
  selected,
}) => {
  const [edgePath, labelX, labelY] = getSmoothStepPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
    borderRadius: 12,
  });

  const color = selected ? '#06B6D4' : data?.color || '#6366F1';
  const thickness = data?.thickness ?? 2;
  const lineStyle = data?.lineStyle ?? 'solid';
  const direction = data?.direction ?? 'forward';
  const animated = data?.animated ?? false;
  const label = data?.label ?? '';

  const dashArray =
    lineStyle === 'dashed' ? '6 4' : lineStyle === 'dotted' ? '2 4' : undefined;

  const endMarkerId = `sc-arrow-end-${id}`;
  const startMarkerId = `sc-arrow-start-${id}`;

  const showEnd = direction === 'forward' || direction === 'both';
  const showStart = direction === 'backward' || direction === 'both';

  return (
    <>
      <defs>
        {showEnd && (
          <marker
            id={endMarkerId}
            markerWidth="12"
            markerHeight="12"
            refX="9"
            refY="6"
            orient="auto"
            markerUnits="userSpaceOnUse"
          >
            <path d="M 1 1 L 10 6 L 1 11 z" fill={color} />
          </marker>
        )}
        {showStart && (
          <marker
            id={startMarkerId}
            markerWidth="12"
            markerHeight="12"
            refX="2"
            refY="6"
            orient="auto"
            markerUnits="userSpaceOnUse"
          >
            <path d="M 10 1 L 1 6 L 10 11 z" fill={color} />
          </marker>
        )}
      </defs>

      <BaseEdge
        id={id}
        path={edgePath}
        markerEnd={showEnd ? `url(#${endMarkerId})` : undefined}
        markerStart={showStart ? `url(#${startMarkerId})` : undefined}
        className={animated ? 'sc-edge-animated' : undefined}
        style={{
          stroke: color,
          strokeWidth: selected ? thickness + 1 : thickness,
          strokeDasharray: animated && !dashArray ? '8 4' : dashArray,
        }}
      />

      {label && (
        <EdgeLabelRenderer>
          <div
            style={{
              position: 'absolute',
              transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
              pointerEvents: 'all',
            }}
            className="nodrag nopan px-2 py-0.5 rounded-md text-[10px] font-medium border bg-[var(--sc-sidebar)] text-[var(--sc-text)] border-[var(--sc-border)] shadow-sm whitespace-nowrap"
          >
            {label}
          </div>
        </EdgeLabelRenderer>
      )}
    </>
  );
};

export const EDGE_TYPES = {
  systemEdge: SystemEdgeComponent,
};
