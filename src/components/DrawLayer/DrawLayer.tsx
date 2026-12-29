import React, { useCallback, useRef, useState, useEffect } from 'react';
import { useReactFlow } from '@xyflow/react';
import { useDiagramStore } from '../../store';
import { DrawStroke, DrawnShape } from '../../store/types';

const DrawLayer: React.FC = () => {
  const {
    activeTool,
    drawColor,
    drawWidth,
    strokes,
    shapes,
    selectedShapeType,
    addStroke,
    removeStroke,
    addShape,
    updateShape,
    removeShape,
  } = useDiagramStore();

  const { screenToFlowPosition, getViewport } = useReactFlow();
  const svgRef = useRef<SVGSVGElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [currentStroke, setCurrentStroke] = useState<{ x: number; y: number }[]>([]);
  const [shapeStart, setShapeStart] = useState<{ x: number; y: number } | null>(null);
  const [shapePreview, setShapePreview] = useState<DrawnShape | null>(null);
  const [editingTextId, setEditingTextId] = useState<string | null>(null);
  const [editingTextValue, setEditingTextValue] = useState('');

  const isActive = activeTool === 'draw' || activeTool === 'eraser' || activeTool === 'shape' || activeTool === 'text';

  const getFlowPosition = useCallback(
    (e: React.MouseEvent) => {
      const pos = screenToFlowPosition({ x: e.clientX, y: e.clientY });
      return pos;
    },
    [screenToFlowPosition]
  );

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      if (!isActive) return;
      if (e.button !== 0) return;

      const pos = getFlowPosition(e);

      if (activeTool === 'draw') {
        setIsDrawing(true);
        setCurrentStroke([pos]);
      } else if (activeTool === 'eraser') {
        // Check if clicking near a stroke to erase
        const threshold = 10 / (getViewport().zoom || 1);
        for (const stroke of strokes) {
          for (const point of stroke.points) {
            const dist = Math.hypot(point.x - pos.x, point.y - pos.y);
            if (dist < threshold) {
              removeStroke(stroke.id);
              return;
            }
          }
        }
        // Check shapes
        for (const shape of shapes) {
          if (
            pos.x >= shape.x &&
            pos.x <= shape.x + shape.width &&
            pos.y >= shape.y &&
            pos.y <= shape.y + shape.height
          ) {
            removeShape(shape.id);
            return;
          }
        }
        setIsDrawing(true);
      } else if (activeTool === 'shape') {
        setShapeStart(pos);
        const preview: DrawnShape = {
          id: `shape-preview`,
          type: selectedShapeType as DrawnShape['type'],
          x: pos.x,
          y: pos.y,
          width: 0,
          height: 0,
          color: drawColor,
          fill: selectedShapeType === 'stickyNote' ? '#fef08a' : 'transparent',
          strokeWidth: 2,
        };
        setShapePreview(preview);
        setIsDrawing(true);
      } else if (activeTool === 'text') {
        const newShape: DrawnShape = {
          id: `shape-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          type: 'text',
          x: pos.x,
          y: pos.y,
          width: 200,
          height: 40,
          color: drawColor,
          fill: 'transparent',
          strokeWidth: 0,
          text: 'Double-click to edit',
        };
        addShape(newShape);
      }
    },
    [isActive, activeTool, getFlowPosition, drawColor, selectedShapeType, strokes, shapes, getViewport, removeStroke, removeShape, addShape]
  );

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!isDrawing) return;
      const pos = getFlowPosition(e);

      if (activeTool === 'draw') {
        setCurrentStroke((prev) => [...prev, pos]);
      } else if (activeTool === 'eraser') {
        const threshold = 10 / (getViewport().zoom || 1);
        for (const stroke of strokes) {
          for (const point of stroke.points) {
            const dist = Math.hypot(point.x - pos.x, point.y - pos.y);
            if (dist < threshold) {
              removeStroke(stroke.id);
              break;
            }
          }
        }
      } else if (activeTool === 'shape' && shapeStart) {
        const width = pos.x - shapeStart.x;
        const height = pos.y - shapeStart.y;
        setShapePreview((prev) =>
          prev
            ? {
                ...prev,
                x: width >= 0 ? shapeStart.x : pos.x,
                y: height >= 0 ? shapeStart.y : pos.y,
                width: Math.abs(width),
                height: Math.abs(height),
              }
            : null
        );
      }
    },
    [isDrawing, activeTool, getFlowPosition, shapeStart, strokes, getViewport, removeStroke]
  );

  const handleMouseUp = useCallback(() => {
    if (!isDrawing) return;
    setIsDrawing(false);

    if (activeTool === 'draw' && currentStroke.length > 1) {
      addStroke({
        id: `stroke-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        points: currentStroke,
        color: drawColor,
        width: drawWidth,
      });
    }
    setCurrentStroke([]);

    if (activeTool === 'shape' && shapePreview && shapePreview.width > 5 && shapePreview.height > 5) {
      const finalShape: DrawnShape = {
        ...shapePreview,
        id: `shape-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      };
      addShape(finalShape);
    }
    setShapePreview(null);
    setShapeStart(null);
  }, [isDrawing, activeTool, currentStroke, drawColor, drawWidth, shapePreview, addStroke, addShape]);

  const handleShapeDoubleClick = useCallback(
    (e: React.MouseEvent, shape: DrawnShape) => {
      e.stopPropagation();
      setEditingTextId(shape.id);
      setEditingTextValue(shape.text || '');
    },
    []
  );

  const handleTextSubmit = useCallback(() => {
    if (editingTextId) {
      updateShape(editingTextId, { text: editingTextValue });
      setEditingTextId(null);
    }
  }, [editingTextId, editingTextValue, updateShape]);

  const pointsToPath = (points: { x: number; y: number }[]) => {
    if (points.length === 0) return '';
    return points.reduce((path, point, i) => {
      if (i === 0) return `M ${point.x} ${point.y}`;
      return `${path} L ${point.x} ${point.y}`;
    }, '');
  };

  const renderShape = (shape: DrawnShape, isPreview = false) => {
    const key = isPreview ? 'preview' : shape.id;
    const commonStyle = {
      cursor: isActive ? 'crosshair' : 'pointer',
    };

    switch (shape.type) {
      case 'rectangle':
        return (
          <rect
            key={key}
            x={shape.x}
            y={shape.y}
            width={shape.width}
            height={shape.height}
            fill={shape.fill}
            stroke={shape.color}
            strokeWidth={shape.strokeWidth}
            rx={4}
            style={commonStyle}
            onDoubleClick={(e) => handleShapeDoubleClick(e as unknown as React.MouseEvent, shape)}
          />
        );
      case 'circle':
        return (
          <ellipse
            key={key}
            cx={shape.x + shape.width / 2}
            cy={shape.y + shape.height / 2}
            rx={shape.width / 2}
            ry={shape.height / 2}
            fill={shape.fill}
            stroke={shape.color}
            strokeWidth={shape.strokeWidth}
            style={commonStyle}
            onDoubleClick={(e) => handleShapeDoubleClick(e as unknown as React.MouseEvent, shape)}
          />
        );
      case 'diamond':
        const cx = shape.x + shape.width / 2;
        const cy = shape.y + shape.height / 2;
        const hw = shape.width / 2;
        const hh = shape.height / 2;
        return (
          <polygon
            key={key}
            points={`${cx},${shape.y} ${shape.x + shape.width},${cy} ${cx},${shape.y + shape.height} ${shape.x},${cy}`}
            fill={shape.fill}
            stroke={shape.color}
            strokeWidth={shape.strokeWidth}
            style={commonStyle}
            onDoubleClick={(e) => handleShapeDoubleClick(e as unknown as React.MouseEvent, shape)}
          />
        );
      case 'stickyNote':
        return (
          <g key={key} onDoubleClick={(e) => handleShapeDoubleClick(e as unknown as React.MouseEvent, shape)}>
            <rect
              x={shape.x}
              y={shape.y}
              width={shape.width}
              height={shape.height}
              fill={shape.fill || '#fef08a'}
              stroke={shape.color}
              strokeWidth={shape.strokeWidth}
              rx={2}
            />
            {/* Fold corner */}
            <path
              d={`M ${shape.x + shape.width - 15} ${shape.y} L ${shape.x + shape.width} ${shape.y + 15}`}
              fill="none"
              stroke={shape.color}
              strokeWidth={1}
              opacity={0.5}
            />
            {shape.text && (
              <text
                x={shape.x + 8}
                y={shape.y + 20}
                fill="#1a1a2e"
                fontSize={12}
                fontFamily="Inter, sans-serif"
              >
                {shape.text}
              </text>
            )}
          </g>
        );
      case 'text':
        return (
          <g key={key} onDoubleClick={(e) => handleShapeDoubleClick(e as unknown as React.MouseEvent, shape)}>
            {editingTextId === shape.id ? (
              <foreignObject x={shape.x} y={shape.y} width={shape.width} height={shape.height}>
                <input
                  style={{
                    width: '100%',
                    background: 'rgba(30,30,50,0.9)',
                    border: '1px solid #6366f1',
                    color: '#fff',
                    padding: '4px 8px',
                    fontSize: '14px',
                    borderRadius: '4px',
                    outline: 'none',
                    fontFamily: 'Inter, sans-serif',
                  }}
                  value={editingTextValue}
                  onChange={(e) => setEditingTextValue(e.target.value)}
                  onBlur={handleTextSubmit}
                  onKeyDown={(e) => { if (e.key === 'Enter') handleTextSubmit(); }}
                  autoFocus
                />
              </foreignObject>
            ) : (
              <text
                x={shape.x}
                y={shape.y + 20}
                fill={shape.color}
                fontSize={16}
                fontFamily="Inter, sans-serif"
                style={{ cursor: 'text' }}
              >
                {shape.text || 'Text'}
              </text>
            )}
          </g>
        );
      default:
        return null;
    }
  };

  const viewport = getViewport();

  return (
    <svg
      ref={svgRef}
      className="draw-layer"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: isActive ? 'all' : 'none',
        zIndex: isActive ? 5 : 1,
        cursor: activeTool === 'draw' ? 'crosshair' : activeTool === 'eraser' ? 'cell' : activeTool === 'shape' ? 'crosshair' : activeTool === 'text' ? 'text' : 'default',
      }}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      <g transform={`translate(${viewport.x}, ${viewport.y}) scale(${viewport.zoom})`}>
        {/* Rendered strokes */}
        {strokes.map((stroke) => (
          <path
            key={stroke.id}
            d={pointsToPath(stroke.points)}
            fill="none"
            stroke={stroke.color}
            strokeWidth={stroke.width}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ))}

        {/* Current stroke being drawn */}
        {currentStroke.length > 1 && (
          <path
            d={pointsToPath(currentStroke)}
            fill="none"
            stroke={drawColor}
            strokeWidth={drawWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={0.8}
          />
        )}

        {/* Rendered shapes */}
        {shapes.map((shape) => renderShape(shape))}

        {/* Shape preview */}
        {shapePreview && renderShape(shapePreview, true)}
      </g>
    </svg>
  );
};

export default DrawLayer;
