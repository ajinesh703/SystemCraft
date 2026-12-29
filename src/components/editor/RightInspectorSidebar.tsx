import React from 'react';
import { CONNECTION_DEFAULTS, useDiagramStore } from '@/store/useDiagramStore';
import { getElementDef } from '@/data/elements';
import { AVAILABLE_ICON_NAMES, ElementIcon } from '@/components/icons/ElementIcon';
import { Badge, Button, Input, Select, Textarea } from '@/components/ui/primitives';
import type { ArrowDirection, ConnectionType, LineStyle } from '@/types/diagram';
import { BookOpen, RotateCcw, SlidersHorizontal, Sparkles } from 'lucide-react';

const EDGE_LABEL_PRESETS = [
  'HTTP Request',
  'REST API',
  'gRPC',
  'SQL Query',
  'Database Response',
  'Events',
  'WebSocket',
  'Authentication Token',
];

export const RightInspectorSidebar: React.FC = () => {
  const {
    rightSidebarOpen,
    rightTab,
    setRightTab,
    nodes,
    edges,
    updateNodeData,
    updateNodeDimensions,
    resetNodeProperties,
    updateEdgeData,
    resetEdgeProperties,
    selectedLearningElementId,
    customElements,
    symbolOnlyMode,
  } = useDiagramStore();

  if (!rightSidebarOpen) return null;

  const selectedNodes = nodes.filter((n) => n.selected);
  const selectedEdges = edges.filter((e) => e.selected);
  const selectedNode = selectedNodes.length === 1 ? selectedNodes[0] : null;
  const selectedEdge = !selectedNode && selectedEdges.length === 1 ? selectedEdges[0] : null;

  const learnElementId = selectedNode?.data.elementId || selectedLearningElementId;
  const learnDef =
    getElementDef(learnElementId) ||
    customElements.find((c) => c.id === learnElementId);

  return (
    <aside className="w-80 shrink-0 border-l border-[var(--sc-border)] bg-[var(--sc-sidebar)] flex flex-col h-full overflow-hidden">
      {/* Tabs */}
      <div className="grid grid-cols-2 border-b border-[var(--sc-border)] p-1 gap-1 bg-[var(--sc-bg)]">
        <button
          onClick={() => setRightTab('properties')}
          className={`flex items-center justify-center gap-1.5 py-1.5 rounded-md text-xs font-medium transition-colors ${
            rightTab === 'properties'
              ? 'bg-[var(--sc-sidebar)] text-[var(--sc-text)] shadow-sm border border-[var(--sc-border)]'
              : 'text-[var(--sc-muted)] hover:text-[var(--sc-text)]'
          }`}
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          Properties
        </button>
        <button
          onClick={() => setRightTab('learn')}
          className={`flex items-center justify-center gap-1.5 py-1.5 rounded-md text-xs font-medium transition-colors ${
            rightTab === 'learn'
              ? 'bg-[var(--sc-sidebar)] text-cyan-400 shadow-sm border border-[var(--sc-border)]'
              : 'text-[var(--sc-muted)] hover:text-[var(--sc-text)]'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          Learn Mode
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-3.5">
        {rightTab === 'properties' && (
          <>
            {selectedNode ? (
              <div className="space-y-3.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-7 h-7 rounded-md flex items-center justify-center"
                      style={{
                        backgroundColor: `${selectedNode.data.borderColor}25`,
                        color: selectedNode.data.borderColor,
                      }}
                    >
                      <ElementIcon name={selectedNode.data.icon} className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold">Block Properties</div>
                      <div className="text-[10px] text-[var(--sc-muted)]">
                        {selectedNode.data.category}
                      </div>
                    </div>
                  </div>
                  <Button
                    size="xs"
                    variant="ghost"
                    onClick={() => resetNodeProperties(selectedNode.id)}
                    title="Reset to defaults"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Reset
                  </Button>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-[var(--sc-muted)] mb-1">
                    Element Name
                  </label>
                  <Input
                    value={selectedNode.data.label}
                    onChange={(e) =>
                      updateNodeData(selectedNode.id, { label: e.target.value })
                    }
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-[var(--sc-muted)] mb-1">
                    Description / Subtitle
                  </label>
                  <Textarea
                    rows={2}
                    value={selectedNode.data.description}
                    onChange={(e) =>
                      updateNodeData(selectedNode.id, { description: e.target.value })
                    }
                  />
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-[11px] font-medium text-[var(--sc-muted)] mb-1">
                      Background
                    </label>
                    <div className="flex items-center gap-1.5">
                      <input
                        type="color"
                        value={
                          selectedNode.data.bgColor.startsWith('#')
                            ? selectedNode.data.bgColor
                            : '#1E293B'
                        }
                        onChange={(e) =>
                          updateNodeData(selectedNode.id, { bgColor: e.target.value })
                        }
                        className="w-8 h-8 rounded border border-[var(--sc-border)] bg-transparent cursor-pointer shrink-0"
                      />
                      <Input
                        value={selectedNode.data.bgColor}
                        onChange={(e) =>
                          updateNodeData(selectedNode.id, { bgColor: e.target.value })
                        }
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-[var(--sc-muted)] mb-1">
                      Border Color
                    </label>
                    <div className="flex items-center gap-1.5">
                      <input
                        type="color"
                        value={
                          selectedNode.data.borderColor.startsWith('#')
                            ? selectedNode.data.borderColor
                            : '#6366F1'
                        }
                        onChange={(e) =>
                          updateNodeData(selectedNode.id, { borderColor: e.target.value })
                        }
                        className="w-8 h-8 rounded border border-[var(--sc-border)] bg-transparent cursor-pointer shrink-0"
                      />
                      <Input
                        value={selectedNode.data.borderColor}
                        onChange={(e) =>
                          updateNodeData(selectedNode.id, { borderColor: e.target.value })
                        }
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-[11px] font-medium text-[var(--sc-muted)] mb-1">
                      Width (px)
                    </label>
                    <Input
                      type="number"
                      min={100}
                      max={1200}
                      value={
                        Number(selectedNode.style?.width) ||
                        selectedNode.measured?.width ||
                        190
                      }
                      onChange={(e) =>
                        updateNodeDimensions(
                          selectedNode.id,
                          Number(e.target.value) || 190,
                          Number(selectedNode.style?.height) ||
                            selectedNode.measured?.height ||
                            76
                        )
                      }
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-[var(--sc-muted)] mb-1">
                      Height (px)
                    </label>
                    <Input
                      type="number"
                      min={40}
                      max={900}
                      value={
                        Number(selectedNode.style?.height) ||
                        selectedNode.measured?.height ||
                        76
                      }
                      onChange={(e) =>
                        updateNodeDimensions(
                          selectedNode.id,
                          Number(selectedNode.style?.width) ||
                            selectedNode.measured?.width ||
                            190,
                          Number(e.target.value) || 76
                        )
                      }
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-[11px] font-medium text-[var(--sc-muted)] mb-1">
                      Border Radius ({selectedNode.data.borderRadius}px)
                    </label>
                    <input
                      type="range"
                      min={0}
                      max={28}
                      value={selectedNode.data.borderRadius ?? 10}
                      onChange={(e) =>
                        updateNodeData(selectedNode.id, {
                          borderRadius: Number(e.target.value),
                        })
                      }
                      className="w-full accent-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-[var(--sc-muted)] mb-1">
                      Text Size ({selectedNode.data.fontSize}px)
                    </label>
                    <input
                      type="range"
                      min={10}
                      max={24}
                      value={selectedNode.data.fontSize ?? 13}
                      onChange={(e) =>
                        updateNodeData(selectedNode.id, {
                          fontSize: Number(e.target.value),
                        })
                      }
                      className="w-full accent-indigo-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-[11px] font-medium text-[var(--sc-muted)] mb-1">
                      Icon
                    </label>
                    <Select
                      value={selectedNode.data.icon}
                      onChange={(e) =>
                        updateNodeData(selectedNode.id, { icon: e.target.value })
                      }
                    >
                      {AVAILABLE_ICON_NAMES.map((ic) => (
                        <option key={ic} value={ic}>
                          {ic}
                        </option>
                      ))}
                    </Select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-[var(--sc-muted)] mb-1">
                      Font Color
                    </label>
                    <input
                      type="color"
                      value={selectedNode.data.fontColor || '#F9FAFB'}
                      onChange={(e) =>
                        updateNodeData(selectedNode.id, { fontColor: e.target.value })
                      }
                      className="w-full h-8 rounded border border-[var(--sc-border)] bg-transparent cursor-pointer"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-[var(--sc-muted)] mb-1">
                    Architecture Notes
                  </label>
                  <Textarea
                    rows={3}
                    value={selectedNode.data.notes}
                    onChange={(e) =>
                      updateNodeData(selectedNode.id, { notes: e.target.value })
                    }
                    placeholder="Add SLA, scaling notes, or capacity estimates..."
                  />
                </div>

                {selectedNode.type === 'systemNode' && (
                  <div className="pt-2 border-t border-[var(--sc-border)] space-y-2">
                    <label className="flex items-center justify-between text-xs cursor-pointer">
                      <span>Show Name Label</span>
                      <input
                        type="checkbox"
                        checked={
                          selectedNode.data.showLabel !== undefined
                            ? selectedNode.data.showLabel
                            : !symbolOnlyMode
                        }
                        onChange={(e) =>
                          updateNodeData(selectedNode.id, { showLabel: e.target.checked })
                        }
                        className="w-4 h-4 accent-indigo-500"
                      />
                    </label>
                    <label className="flex items-center justify-between text-xs cursor-pointer">
                      <span>Show Description</span>
                      <input
                        type="checkbox"
                        checked={
                          selectedNode.data.showDescription !== undefined
                            ? selectedNode.data.showDescription
                            : !symbolOnlyMode
                        }
                        onChange={(e) =>
                          updateNodeData(selectedNode.id, {
                            showDescription: e.target.checked,
                          })
                        }
                        className="w-4 h-4 accent-indigo-500"
                      />
                    </label>
                  </div>
                )}
              </div>
            ) : selectedEdge ? (
              <div className="space-y-3.5">
                <div className="flex items-center justify-between">
                  <div className="text-xs font-semibold">Connection Properties</div>
                  <Button
                    size="xs"
                    variant="ghost"
                    onClick={() => resetEdgeProperties(selectedEdge.id)}
                  >
                    <RotateCcw className="w-3 h-3" />
                    Reset
                  </Button>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-[var(--sc-muted)] mb-1">
                    Connection Type
                  </label>
                  <Select
                    value={selectedEdge.data?.connectionType ?? 'solid-arrow'}
                    onChange={(e) => {
                      const t = e.target.value as ConnectionType;
                      updateEdgeData(selectedEdge.id, CONNECTION_DEFAULTS[t]);
                    }}
                  >
                    <option value="solid-arrow">Solid Arrow (Standard)</option>
                    <option value="dashed-arrow">Dashed Arrow (Async)</option>
                    <option value="dotted-line">Dotted Line (Optional)</option>
                    <option value="bidirectional-arrow">Bidirectional Arrow (2-Way)</option>
                    <option value="no-arrow">No Arrow (Logical)</option>
                    <option value="thick-arrow">Thick Arrow (High Volume)</option>
                  </Select>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-[var(--sc-muted)] mb-1">
                    Connection Label
                  </label>
                  <Input
                    value={selectedEdge.data?.label ?? ''}
                    onChange={(e) =>
                      updateEdgeData(selectedEdge.id, { label: e.target.value })
                    }
                    placeholder="e.g., REST API, gRPC, SQL Query..."
                  />
                  <div className="flex flex-wrap gap-1 mt-2">
                    {EDGE_LABEL_PRESETS.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() =>
                          updateEdgeData(selectedEdge.id, { label: preset })
                        }
                        className="px-1.5 py-0.5 text-[10px] rounded border border-[var(--sc-border)] bg-[var(--sc-bg)] hover:border-indigo-500 text-[var(--sc-muted)] hover:text-[var(--sc-text)]"
                      >
                        {preset}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-[11px] font-medium text-[var(--sc-muted)] mb-1">
                      Line Style
                    </label>
                    <Select
                      value={selectedEdge.data?.lineStyle ?? 'solid'}
                      onChange={(e) =>
                        updateEdgeData(selectedEdge.id, {
                          lineStyle: e.target.value as LineStyle,
                        })
                      }
                    >
                      <option value="solid">Solid</option>
                      <option value="dashed">Dashed</option>
                      <option value="dotted">Dotted</option>
                    </Select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-[var(--sc-muted)] mb-1">
                      Direction
                    </label>
                    <Select
                      value={selectedEdge.data?.direction ?? 'forward'}
                      onChange={(e) =>
                        updateEdgeData(selectedEdge.id, {
                          direction: e.target.value as ArrowDirection,
                        })
                      }
                    >
                      <option value="forward">Forward (→)</option>
                      <option value="backward">Backward (←)</option>
                      <option value="both">Bidirectional (↔)</option>
                      <option value="none">No Arrow (—)</option>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-[11px] font-medium text-[var(--sc-muted)] mb-1">
                      Line Color
                    </label>
                    <input
                      type="color"
                      value={selectedEdge.data?.color ?? '#6366F1'}
                      onChange={(e) =>
                        updateEdgeData(selectedEdge.id, { color: e.target.value })
                      }
                      className="w-full h-8 rounded border border-[var(--sc-border)] bg-transparent cursor-pointer"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-[var(--sc-muted)] mb-1">
                      Thickness ({selectedEdge.data?.thickness ?? 2}px)
                    </label>
                    <input
                      type="range"
                      min={1}
                      max={6}
                      value={selectedEdge.data?.thickness ?? 2}
                      onChange={(e) =>
                        updateEdgeData(selectedEdge.id, {
                          thickness: Number(e.target.value),
                        })
                      }
                      className="w-full accent-indigo-500 mt-2"
                    />
                  </div>
                </div>

                <label className="flex items-center justify-between pt-1 cursor-pointer">
                  <span className="text-xs font-medium">Animate Data Flow</span>
                  <input
                    type="checkbox"
                    checked={Boolean(selectedEdge.data?.animated)}
                    onChange={(e) =>
                      updateEdgeData(selectedEdge.id, { animated: e.target.checked })
                    }
                    className="w-4 h-4 accent-indigo-500"
                  />
                </label>
              </div>
            ) : (
              <div className="text-center py-12 px-4 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-[var(--sc-card)] border border-[var(--sc-border)] mx-auto flex items-center justify-center text-[var(--sc-muted)]">
                  <SlidersHorizontal className="w-5 h-5" />
                </div>
                <div className="text-xs font-medium">No Element Selected</div>
                <p className="text-[11px] text-[var(--sc-muted)] leading-relaxed">
                  Click any component block or connection on the canvas to customize its colors, dimensions, labels, and notes.
                </p>
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => setRightTab('learn')}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Open Learning Mode
                </Button>
              </div>
            )}
          </>
        )}

        {rightTab === 'learn' && learnDef && (
          <div className="space-y-4">
            <div className="flex items-start gap-2.5 pb-3 border-b border-[var(--sc-border)]">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                style={{
                  backgroundColor: `${learnDef.defaultBorderColor}22`,
                  border: `1px solid ${learnDef.defaultBorderColor}55`,
                  color: learnDef.defaultBorderColor,
                }}
              >
                <ElementIcon name={learnDef.icon} className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-semibold leading-tight">{learnDef.name}</h3>
                <Badge variant="accent" className="mt-1">
                  {learnDef.category}
                </Badge>
              </div>
            </div>

            <section className="space-y-1">
              <h4 className="text-[11px] font-semibold uppercase tracking-wider text-indigo-400">
                Definition
              </h4>
              <p className="text-xs text-[var(--sc-text)] leading-relaxed">
                {learnDef.learning.definition}
              </p>
            </section>

            <section className="space-y-1">
              <h4 className="text-[11px] font-semibold uppercase tracking-wider text-indigo-400">
                What It Does & Why Used
              </h4>
              <p className="text-xs text-[var(--sc-muted)] leading-relaxed">
                {learnDef.learning.whatItDoes}
              </p>
              <p className="text-xs text-[var(--sc-muted)] leading-relaxed">
                {learnDef.learning.whyUsed}
              </p>
            </section>

            <section className="space-y-1.5">
              <h4 className="text-[11px] font-semibold uppercase tracking-wider text-cyan-400">
                How It Works
              </h4>
              <ol className="space-y-1.5">
                {learnDef.learning.howItWorks.map((step, i) => (
                  <li
                    key={i}
                    className="text-xs text-[var(--sc-text)] bg-[var(--sc-card)] border border-[var(--sc-border)] rounded-md px-2.5 py-1.5 leading-snug"
                  >
                    <span className="font-semibold text-cyan-400 mr-1.5">{i + 1}.</span>
                    {step}
                  </li>
                ))}
              </ol>
            </section>

            <div className="grid grid-cols-1 gap-2.5">
              <div className="p-2.5 rounded-lg bg-emerald-500/5 border border-emerald-500/20">
                <div className="text-[11px] font-semibold text-emerald-400 mb-1">
                  Advantages
                </div>
                <ul className="space-y-1 text-[11px] text-[var(--sc-muted)] list-disc pl-4">
                  {learnDef.learning.advantages.map((a, idx) => (
                    <li key={idx}>{a}</li>
                  ))}
                </ul>
              </div>
              <div className="p-2.5 rounded-lg bg-amber-500/5 border border-amber-500/20">
                <div className="text-[11px] font-semibold text-amber-400 mb-1">
                  Trade-offs / Disadvantages
                </div>
                <ul className="space-y-1 text-[11px] text-[var(--sc-muted)] list-disc pl-4">
                  {learnDef.learning.disadvantages.map((d, idx) => (
                    <li key={idx}>{d}</li>
                  ))}
                </ul>
              </div>
            </div>

            <section className="space-y-1.5">
              <h4 className="text-[11px] font-semibold uppercase tracking-wider text-indigo-400">
                Real-World Use Cases
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {learnDef.learning.realWorldExamples.map((ex, i) => (
                  <Badge key={i}>{ex}</Badge>
                ))}
              </div>
            </section>

            <section className="space-y-1">
              <h4 className="text-[11px] font-semibold uppercase tracking-wider text-indigo-400">
                When To Use It
              </h4>
              <p className="text-xs text-[var(--sc-muted)] leading-relaxed">
                {learnDef.learning.whenToUse}
              </p>
            </section>

            {learnDef.learning.interviewQuestions.length > 0 && (
              <section className="space-y-2 pt-1">
                <h4 className="text-[11px] font-semibold uppercase tracking-wider text-cyan-400">
                  Common Interview Questions
                </h4>
                {learnDef.learning.interviewQuestions.map((iq, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-lg bg-[var(--sc-card)] border border-[var(--sc-border)] space-y-1"
                  >
                    <div className="text-xs font-semibold text-[var(--sc-text)]">
                      Q: {iq.q}
                    </div>
                    <div className="text-[11px] text-[var(--sc-muted)] leading-relaxed">
                      {iq.a}
                    </div>
                  </div>
                ))}
              </section>
            )}
          </div>
        )}
      </div>
    </aside>
  );
};
