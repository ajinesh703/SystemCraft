import React, { useMemo, useState } from 'react';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { ELEMENT_CATEGORIES, SYSTEM_ELEMENTS } from '@/data/elements';
import { useDiagramStore } from '@/store/useDiagramStore';
import { ElementIcon } from '@/components/icons/ElementIcon';
import { Badge, Button, Input } from '@/components/ui/primitives';
import { BookOpen, Plus, Search } from 'lucide-react';

export const ComponentsPage: React.FC = () => {
  const { addElementNode, setCurrentPage, setSelectedLearningElementId, setRightTab } =
    useDiagramStore();
  const [query, setQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState<string>('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SYSTEM_ELEMENTS.filter((el) => {
      const catOk = selectedCat === 'All' || el.category === selectedCat;
      const qOk =
        !q ||
        el.name.toLowerCase().includes(q) ||
        el.description.toLowerCase().includes(q) ||
        el.category.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [query, selectedCat]);

  return (
    <div className="min-h-screen bg-[var(--sc-bg)] text-[var(--sc-text)]">
      <SiteHeader />

      <main className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Component Library</h1>
            <p className="text-xs text-[var(--sc-muted)] mt-1">
              Browse all {SYSTEM_ELEMENTS.length} system design elements across 10 categories.
            </p>
          </div>

          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-[var(--sc-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search components..."
              className="pl-9 h-9"
            />
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => setSelectedCat('All')}
            className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
              selectedCat === 'All'
                ? 'bg-indigo-600 text-white border-indigo-500'
                : 'bg-[var(--sc-sidebar)] text-[var(--sc-muted)] border-[var(--sc-border)] hover:text-[var(--sc-text)]'
            }`}
          >
            All ({SYSTEM_ELEMENTS.length})
          </button>
          {ELEMENT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCat(cat)}
              className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
                selectedCat === cat
                  ? 'bg-indigo-600 text-white border-indigo-500'
                  : 'bg-[var(--sc-sidebar)] text-[var(--sc-muted)] border-[var(--sc-border)] hover:text-[var(--sc-text)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((el) => (
            <div
              key={el.id}
              className="p-4 rounded-xl border border-[var(--sc-border)] bg-[var(--sc-sidebar)] flex flex-col justify-between gap-3 hover:border-indigo-500/50 transition-colors"
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor: `${el.defaultBorderColor}20`,
                        color: el.defaultBorderColor,
                      }}
                    >
                      <ElementIcon name={el.icon} className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold">{el.name}</div>
                      <div className="text-[10px] text-[var(--sc-muted)]">
                        {el.subcategory ? `${el.category} • ${el.subcategory}` : el.category}
                      </div>
                    </div>
                  </div>
                </div>
                <p className="text-xs text-[var(--sc-muted)] leading-relaxed">
                  {el.description}
                </p>
              </div>

              <div className="flex items-center gap-2 pt-2 border-t border-[var(--sc-border)]">
                <Button
                  size="xs"
                  variant="primary"
                  onClick={() => {
                    addElementNode(el.id, { x: 250, y: 180 });
                    setCurrentPage('editor');
                  }}
                >
                  <Plus className="w-3 h-3" />
                  Add to Canvas
                </Button>
                <Button
                  size="xs"
                  variant="outline"
                  onClick={() => {
                    setSelectedLearningElementId(el.id);
                    setRightTab('learn');
                    setCurrentPage('learn');
                  }}
                >
                  <BookOpen className="w-3 h-3" />
                  Learn
                </Button>
                <Badge className="ml-auto">{el.nodeKind === 'groupNode' ? 'Container' : 'Block'}</Badge>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};
