import React, { useState, useCallback, useRef } from 'react';
import { useDiagramStore } from '../../store';
import { ToolType } from '../../store/types';
import { useReactFlow } from '@xyflow/react';
import { templates } from '../../templates';
import { downloadJSON, importFromJSON, exportToPNG, exportToSVG } from '../../utils/export';
import {
  SelectIcon,
  PanIcon,
  DrawIcon,
  ShapeIcon,
  TextIcon,
  ConnectorIcon,
  UndoIcon,
  RedoIcon,
  ZoomInIcon,
  ZoomOutIcon,
  FitScreenIcon,
  TrashIcon,
  ExportIcon,
  TemplateIcon,
  EraserIcon,
  ClearIcon,
  MenuIcon,
  RectangleIcon,
  CircleIcon,
  DiamondIcon,
  StickyNoteIcon,
} from '../../icons/toolbar';

const Toolbar: React.FC = () => {
  const {
    activeTool,
    setActiveTool,
    undo,
    redo,
    clearCanvas,
    loadTemplate,
    nodes,
    edges,
    strokes,
    shapes,
    sidebarOpen,
    setSidebarOpen,
    selectedShapeType,
    setSelectedShapeType,
    drawColor,
    setDrawColor,
    drawWidth,
    setDrawWidth,
    importJSON,
  } = useDiagramStore();

  const { zoomIn, zoomOut, fitView } = useReactFlow();
  const [showTemplates, setShowTemplates] = useState(false);
  const [showExport, setShowExport] = useState(false);
  const [showShapes, setShowShapes] = useState(false);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [showDrawOptions, setShowDrawOptions] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  const tools: { type: ToolType; icon: React.ReactNode; label: string }[] = [
    { type: 'select', icon: <SelectIcon size={18} />, label: 'Select (V)' },
    { type: 'pan', icon: <PanIcon size={18} />, label: 'Pan (H)' },
    { type: 'draw', icon: <DrawIcon size={18} />, label: 'Draw (D)' },
    { type: 'eraser', icon: <EraserIcon size={18} />, label: 'Eraser (E)' },
    { type: 'shape', icon: <ShapeIcon size={18} />, label: 'Shapes (S)' },
    { type: 'text', icon: <TextIcon size={18} />, label: 'Text (T)' },
    { type: 'connector', icon: <ConnectorIcon size={18} />, label: 'Connect (C)' },
  ];

  const shapeTypes = [
    { type: 'rectangle', icon: <RectangleIcon size={18} />, label: 'Rectangle' },
    { type: 'circle', icon: <CircleIcon size={18} />, label: 'Circle' },
    { type: 'diamond', icon: <DiamondIcon size={18} />, label: 'Diamond' },
    { type: 'stickyNote', icon: <StickyNoteIcon size={18} />, label: 'Sticky Note' },
  ];

  const handleToolClick = useCallback((tool: ToolType) => {
    setActiveTool(tool);
    if (tool === 'shape') {
      setShowShapes((prev) => !prev);
    } else {
      setShowShapes(false);
    }
    if (tool === 'draw') {
      setShowDrawOptions((prev) => !prev);
    } else {
      setShowDrawOptions(false);
    }
  }, [setActiveTool]);

  const handleClear = useCallback(() => {
    if (showClearConfirm) {
      clearCanvas();
      setShowClearConfirm(false);
    } else {
      setShowClearConfirm(true);
      setTimeout(() => setShowClearConfirm(false), 3000);
    }
  }, [showClearConfirm, clearCanvas]);

  const handleExport = useCallback((format: string) => {
    setShowExport(false);
    const wrapper = document.querySelector('.react-flow') as HTMLElement;
    switch (format) {
      case 'png':
        exportToPNG(wrapper);
        break;
      case 'svg':
        exportToSVG(nodes, edges, wrapper);
        break;
      case 'json':
        downloadJSON(nodes, edges, strokes, shapes);
        break;
    }
  }, [nodes, edges, strokes, shapes]);

  const handleImport = useCallback(() => {
    fileInputRef.current?.click();
    setShowExport(false);
  }, []);

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = importFromJSON(event.target?.result as string);
        importJSON(data);
      } catch (err) {
        alert(`Import failed: ${(err as Error).message}`);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  }, [importJSON]);

  const handleTemplateClick = useCallback((templateId: string) => {
    const template = templates.find((t) => t.id === templateId);
    if (template) {
      loadTemplate(template.nodes, template.edges);
      setTimeout(() => fitView({ padding: 0.2, duration: 500 }), 100);
    }
    setShowTemplates(false);
  }, [loadTemplate, fitView]);

  return (
    <div className="toolbar">
      <div className="toolbar-section">
        <button
          className="toolbar-btn menu-btn"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          title="Toggle sidebar"
        >
          <MenuIcon size={18} />
        </button>
      </div>

      <div className="toolbar-divider" />

      <div className="toolbar-section tools-section">
        {tools.map((tool) => (
          <button
            key={tool.type}
            className={`toolbar-btn ${activeTool === tool.type ? 'active' : ''}`}
            onClick={() => handleToolClick(tool.type)}
            title={tool.label}
          >
            {tool.icon}
          </button>
        ))}
      </div>

      {/* Shape submenu */}
      {showShapes && (
        <div className="toolbar-submenu shape-submenu">
          {shapeTypes.map((shape) => (
            <button
              key={shape.type}
              className={`toolbar-btn ${selectedShapeType === shape.type ? 'active' : ''}`}
              onClick={() => {
                setSelectedShapeType(shape.type);
                setActiveTool('shape');
              }}
              title={shape.label}
            >
              {shape.icon}
              <span className="submenu-label">{shape.label}</span>
            </button>
          ))}
        </div>
      )}

      {/* Draw options */}
      {showDrawOptions && (
        <div className="toolbar-submenu draw-submenu">
          <div className="draw-option">
            <label>Color</label>
            <input
              type="color"
              value={drawColor}
              onChange={(e) => setDrawColor(e.target.value)}
              className="color-input"
            />
          </div>
          <div className="draw-option">
            <label>Width</label>
            <input
              type="range"
              min="1"
              max="10"
              value={drawWidth}
              onChange={(e) => setDrawWidth(Number(e.target.value))}
              className="width-slider"
            />
            <span className="width-value">{drawWidth}px</span>
          </div>
        </div>
      )}

      <div className="toolbar-divider" />

      <div className="toolbar-section">
        <button className="toolbar-btn" onClick={undo} title="Undo (Ctrl+Z)">
          <UndoIcon size={18} />
        </button>
        <button className="toolbar-btn" onClick={redo} title="Redo (Ctrl+Y)">
          <RedoIcon size={18} />
        </button>
      </div>

      <div className="toolbar-divider" />

      <div className="toolbar-section">
        <button className="toolbar-btn" onClick={() => zoomIn()} title="Zoom In">
          <ZoomInIcon size={18} />
        </button>
        <button className="toolbar-btn" onClick={() => zoomOut()} title="Zoom Out">
          <ZoomOutIcon size={18} />
        </button>
        <button className="toolbar-btn" onClick={() => fitView({ padding: 0.2, duration: 500 })} title="Fit to Screen">
          <FitScreenIcon size={18} />
        </button>
      </div>

      <div className="toolbar-divider" />

      <div className="toolbar-section">
        <div className="toolbar-dropdown-container">
          <button
            className="toolbar-btn"
            onClick={() => { setShowTemplates(!showTemplates); setShowExport(false); }}
            title="Templates"
          >
            <TemplateIcon size={18} />
            <span className="btn-label">Templates</span>
          </button>
          {showTemplates && (
            <div className="toolbar-dropdown">
              <div className="dropdown-header">Load Template</div>
              {templates.map((template) => (
                <button
                  key={template.id}
                  className="dropdown-item"
                  onClick={() => handleTemplateClick(template.id)}
                >
                  <div className="dropdown-item-title">{template.name}</div>
                  <div className="dropdown-item-desc">{template.description}</div>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="toolbar-dropdown-container">
          <button
            className="toolbar-btn"
            onClick={() => { setShowExport(!showExport); setShowTemplates(false); }}
            title="Export"
          >
            <ExportIcon size={18} />
            <span className="btn-label">Export</span>
          </button>
          {showExport && (
            <div className="toolbar-dropdown">
              <div className="dropdown-header">Export Diagram</div>
              <button className="dropdown-item" onClick={() => handleExport('png')}>
                Export as PNG
              </button>
              <button className="dropdown-item" onClick={() => handleExport('svg')}>
                Export as SVG
              </button>
              <button className="dropdown-item" onClick={() => handleExport('json')}>
                Export as JSON
              </button>
              <div className="dropdown-divider" />
              <button className="dropdown-item" onClick={handleImport}>
                Import JSON
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="toolbar-spacer" />

      <div className="toolbar-section">
        <button
          className={`toolbar-btn danger ${showClearConfirm ? 'confirm' : ''}`}
          onClick={handleClear}
          title={showClearConfirm ? 'Click again to confirm' : 'Clear Canvas'}
        >
          <ClearIcon size={18} />
          {showClearConfirm && <span className="btn-label">Confirm?</span>}
        </button>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        style={{ display: 'none' }}
        onChange={handleFileChange}
      />
    </div>
  );
};

export default Toolbar;
