import React, { useMemo, useState } from 'react';
import { ELEMENT_CATEGORIES, SYSTEM_ELEMENTS } from '@/data/elements';
import { useDiagramStore } from '@/store/useDiagramStore';
import { ElementIcon, AVAILABLE_ICON_NAMES } from '@/components/icons/ElementIcon';
import { Button, Input, Modal, Select, Textarea } from '@/components/ui/primitives';
import type { ElementCategory, SystemElementDef } from '@/types/diagram';
import { ChevronDown, ChevronRight, Clock, Plus, Search, Star } from 'lucide-react';
import { generateId } from '@/lib/utils';

export const LeftElementsSidebar: React.FC = () => {
  const {
    leftSidebarOpen,
    addElementNode,
    favoriteIds,
    toggleFavorite,
    recentIds,
    customElements,
    addCustomElement,
  } = useDiagramStore();

  const [query, setQuery] = useState('');
  const [expandedCats, setExpandedCats] = useState<Record<string, boolean>>({
    'Client & User Components': true,
    'Load Balancing & Traffic Management': true,
    'Backend & Application Services': true,
    'Databases & Storage': true,
  });
  const [customModalOpen, setCustomModalOpen] = useState(false);
  const [customName, setCustomName] = useState('');
  const [customDesc, setCustomDesc] = useState('');
  const [customIcon, setCustomIcon] = useState('Box');
  const [customBorder, setCustomBorder] = useState('#6366F1');

  const allElements = useMemo(
    () => [...customElements, ...SYSTEM_ELEMENTS],
    [customElements]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allElements;
    return allElements.filter(
      (el) =>
        el.name.toLowerCase().includes(q) ||
        el.category.toLowerCase().includes(q) ||
        (el.subcategory && el.subcategory.toLowerCase().includes(q)) ||
        el.description.toLowerCase().includes(q)
    );
  }, [query, allElements]);

  if (!leftSidebarOpen) return null;

  const toggleCat = (cat: string) =>
    setExpandedCats((prev) => ({ ...prev, [cat]: !prev[cat] }));

  const onDragStart = (e: React.DragEvent, elementId: string) => {
    e.dataTransfer.setData('application/systemcraft-element', elementId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleQuickAdd = (el: SystemElementDef) => {
    const offset = Math.floor(Math.random() * 80) - 40;
    addElementNode(el.id, { x: 240 + offset, y: 180 + offset }, el.id.startsWith('custom-') ? el : undefined);
  };

  const handleCreateCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName.trim()) return;
    const newEl: SystemElementDef = {
      id: generateId('custom'),
      name: customName.trim(),
      category: 'Backend & Application Services' as ElementCategory,
      icon: customIcon,
      nodeKind: 'systemNode',
      defaultColor: '#1E293B',
      defaultBorderColor: customBorder,
      description: customDesc.trim() || 'Custom user-defined system component.',
      learning: {
        definition: `${customName.trim()} is a custom architecture component created in your workspace.`,
        whatItDoes: customDesc.trim() || 'Custom domain component.',
        whyUsed: 'Represents domain-specific services or proprietary infrastructure.',
        howItWorks: ['Connects with upstream and downstream services via defined contracts.'],
        advantages: ['Tailored to your exact architecture'],
        disadvantages: ['Requires team documentation'],
        realWorldExamples: ['Internal platform services'],
        whenToUse: 'Whenever a specialized component is needed beyond the built-in catalog.',
        interviewQuestions: [],
      },
    };
    addCustomElement(newEl);
    setCustomName('');
    setCustomDesc('');
    setCustomModalOpen(false);
  };

  const favoriteElements = allElements.filter((el) => favoriteIds.includes(el.id));
  const recentElements = recentIds
    .map((id) => allElements.find((el) => el.id === id))
    .filter(Boolean) as SystemElementDef[];

  const renderItem = (el: SystemElementDef) => {
    const isFav = favoriteIds.includes(el.id);
    return (
      <div
        key={el.id}
        draggable
        onDragStart={(e) => onDragStart(e, el.id)}
        onClick={() => handleQuickAdd(el)}
        title={`${el.name} — Drag onto canvas or click to add`}
        className="group flex items-center justify-between gap-2 px-2 py-1.5 rounded-lg border border-transparent hover:border-[var(--sc-border)] hover:bg-[var(--sc-card)] cursor-grab active:cursor-grabbing transition-colors"
      >
        <div className="flex items-center gap-2 min-w-0">
          <div
            className="w-6 h-6 rounded-md flex items-center justify-center shrink-0"
            style={{
              backgroundColor: `${el.defaultBorderColor}20`,
              color: el.defaultBorderColor,
            }}
          >
            <ElementIcon name={el.icon} className="w-3.5 h-3.5" />
          </div>
          <span className="text-xs text-[var(--sc-text)] truncate">{el.name}</span>
        </div>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(el.id);
          }}
          className={`opacity-0 group-hover:opacity-100 transition-opacity ${
            isFav ? '!opacity-100 text-amber-400' : 'text-[var(--sc-muted)] hover:text-amber-400'
          }`}
          title={isFav ? 'Remove from Favorites' : 'Add to Favorites'}
        >
          <Star className="w-3 h-3" fill={isFav ? 'currentColor' : 'none'} />
        </button>
      </div>
    );
  };

  return (
    <aside className="w-64 shrink-0 border-r border-[var(--sc-border)] bg-[var(--sc-sidebar)] flex flex-col h-full overflow-hidden">
      <div className="p-3 border-b border-[var(--sc-border)] space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--sc-muted)]">
            Elements ({allElements.length})
          </span>
          <Button
            size="xs"
            variant="outline"
            onClick={() => setCustomModalOpen(true)}
            title="Create Custom Component"
          >
            <Plus className="w-3 h-3" />
            Custom
          </Button>
        </div>

        <div className="relative">
          <Search className="w-3.5 h-3.5 text-[var(--sc-muted)] absolute left-2.5 top-1/2 -translate-y-1/2" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search 110+ components..."
            className="pl-8 h-8"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-2 space-y-3">
        {!query && favoriteElements.length > 0 && (
          <div>
            <div className="flex items-center gap-1.5 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-amber-400">
              <Star className="w-3 h-3" fill="currentColor" />
              Favorites
            </div>
            <div className="space-y-0.5">{favoriteElements.map(renderItem)}</div>
          </div>
        )}

        {!query && recentElements.length > 0 && (
          <div>
            <div className="flex items-center gap-1.5 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-cyan-400">
              <Clock className="w-3 h-3" />
              Recent
            </div>
            <div className="space-y-0.5">{recentElements.slice(0, 4).map(renderItem)}</div>
          </div>
        )}

        {customElements.length > 0 && !query && (
          <div>
            <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-indigo-400">
              Custom Components
            </div>
            <div className="space-y-0.5">{customElements.map(renderItem)}</div>
          </div>
        )}

        {ELEMENT_CATEGORIES.map((category) => {
          const items = filtered.filter((el) => el.category === category && !el.id.startsWith('custom-'));
          if (items.length === 0) return null;
          const isOpen = query.trim().length > 0 || Boolean(expandedCats[category]);

          // Group subcategories if present (Databases & Storage)
          const subcategories = Array.from(
            new Set(items.map((i) => i.subcategory).filter(Boolean))
          ) as string[];

          return (
            <div key={category} className="border-t border-[var(--sc-border)]/50 pt-1.5">
              <button
                onClick={() => toggleCat(category)}
                className="w-full flex items-center justify-between px-2 py-1.5 text-left rounded-md hover:bg-[var(--sc-card)] transition-colors"
              >
                <span className="text-[11px] font-semibold text-[var(--sc-text)] leading-tight pr-1">
                  {category}
                </span>
                <span className="flex items-center gap-1 text-[10px] text-[var(--sc-muted)] shrink-0">
                  {items.length}
                  {isOpen ? (
                    <ChevronDown className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5" />
                  )}
                </span>
              </button>

              {isOpen && (
                <div className="mt-1 space-y-1 pl-1">
                  {subcategories.length > 0
                    ? subcategories.map((sub) => (
                        <div key={sub} className="pt-1">
                          <div className="px-2 py-0.5 text-[10px] font-medium text-[var(--sc-muted)] uppercase tracking-wider">
                            {sub}
                          </div>
                          {items
                            .filter((i) => i.subcategory === sub)
                            .map(renderItem)}
                        </div>
                      ))
                    : items.map(renderItem)}
                </div>
              )}
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div className="text-center py-8 px-3 text-xs text-[var(--sc-muted)]">
            No components match "{query}".
          </div>
        )}
      </div>

      <Modal
        open={customModalOpen}
        onClose={() => setCustomModalOpen(false)}
        title="Create Custom Component"
        description="Add a reusable custom architecture block to your Elements Library."
      >
        <form onSubmit={handleCreateCustom} className="space-y-3">
          <div>
            <label className="block text-xs font-medium mb-1">Component Name</label>
            <Input
              required
              value={customName}
              onChange={(e) => setCustomName(e.target.value)}
              placeholder="e.g., Billing Worker, Feature Flag Service"
            />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">Description</label>
            <Textarea
              rows={2}
              value={customDesc}
              onChange={(e) => setCustomDesc(e.target.value)}
              placeholder="Short summary of what this component does..."
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium mb-1">Icon</label>
              <Select value={customIcon} onChange={(e) => setCustomIcon(e.target.value)}>
                {AVAILABLE_ICON_NAMES.map((ic) => (
                  <option key={ic} value={ic}>
                    {ic}
                  </option>
                ))}
              </Select>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Accent Color</label>
              <input
                type="color"
                value={customBorder}
                onChange={(e) => setCustomBorder(e.target.value)}
                className="w-full h-8 rounded border border-[var(--sc-border)] bg-[var(--sc-bg)] cursor-pointer"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="ghost" onClick={() => setCustomModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Create Component
            </Button>
          </div>
        </form>
      </Modal>
    </aside>
  );
};
