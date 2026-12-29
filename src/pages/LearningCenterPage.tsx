import React, { useMemo, useState } from 'react';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { CONCEPT_GUIDES } from '@/data/learningGuides';
import { SYSTEM_ELEMENTS, getElementDef } from '@/data/elements';
import { useDiagramStore } from '@/store/useDiagramStore';
import { ElementIcon } from '@/components/icons/ElementIcon';
import { Badge, Button, Input } from '@/components/ui/primitives';
import { BookOpen, GraduationCap, Plus, Search } from 'lucide-react';

export const LearningCenterPage: React.FC = () => {
  const {
    selectedLearningElementId,
    setSelectedLearningElementId,
    addElementNode,
    setCurrentPage,
  } = useDiagramStore();

  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'guides' | 'explorer'>('guides');

  const selectedEl =
    getElementDef(selectedLearningElementId) ?? SYSTEM_ELEMENTS[0];

  const filteredElements = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SYSTEM_ELEMENTS;
    return SYSTEM_ELEMENTS.filter(
      (e) =>
        e.name.toLowerCase().includes(q) ||
        e.category.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="min-h-screen bg-[var(--sc-bg)] text-[var(--sc-text)]">
      <SiteHeader />

      <main className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold flex items-center gap-2">
              <GraduationCap className="w-6 h-6 text-cyan-400" />
              System Design Learning Center
            </h1>
            <p className="text-xs text-[var(--sc-muted)] mt-1">
              Beginner-friendly architecture guides and deep-dives for every component in the studio.
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-lg border border-[var(--sc-border)] bg-[var(--sc-sidebar)]">
            <button
              onClick={() => setActiveTab('guides')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                activeTab === 'guides'
                  ? 'bg-indigo-600 text-white'
                  : 'text-[var(--sc-muted)] hover:text-[var(--sc-text)]'
              }`}
            >
              Core Concepts
            </button>
            <button
              onClick={() => setActiveTab('explorer')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                activeTab === 'explorer'
                  ? 'bg-indigo-600 text-white'
                  : 'text-[var(--sc-muted)] hover:text-[var(--sc-text)]'
              }`}
            >
              Component Deep-Dive
            </button>
          </div>
        </div>

        {activeTab === 'guides' ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {CONCEPT_GUIDES.map((g) => (
              <article
                key={g.id}
                className="p-5 rounded-xl border border-[var(--sc-border)] bg-[var(--sc-sidebar)] space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <Badge variant={g.level === 'Beginner' ? 'success' : g.level === 'Intermediate' ? 'accent' : 'primary'}>
                    {g.level}
                  </Badge>
                  <span className="text-[11px] text-[var(--sc-muted)]">{g.readTime} read</span>
                </div>
                <h2 className="text-base font-semibold">{g.title}</h2>
                <p className="text-xs text-[var(--sc-muted)] leading-relaxed">{g.summary}</p>

                <div className="space-y-1.5">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-indigo-400">
                    Key Principles
                  </div>
                  <ul className="space-y-1 text-xs text-[var(--sc-text)] list-disc pl-4">
                    {g.keyPoints.map((kp, i) => (
                      <li key={i}>{kp}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-3 rounded-lg bg-[var(--sc-bg)] border border-[var(--sc-border)] space-y-1">
                  <div className="text-[11px] font-semibold text-cyan-400">
                    Example Request Flow
                  </div>
                  {g.exampleFlow.map((step, i) => (
                    <div key={i} className="text-[11px] text-[var(--sc-muted)] font-mono">
                      {step}
                    </div>
                  ))}
                </div>

                <div className="text-xs text-amber-400/90 bg-amber-500/5 border border-amber-500/20 rounded-lg p-2.5">
                  <span className="font-semibold">Trade-offs: </span>
                  {g.tradeOffs}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Sidebar list */}
            <div className="lg:col-span-4 rounded-xl border border-[var(--sc-border)] bg-[var(--sc-sidebar)] p-3 flex flex-col max-h-[75vh]">
              <div className="relative mb-3">
                <Search className="w-3.5 h-3.5 text-[var(--sc-muted)] absolute left-2.5 top-1/2 -translate-y-1/2" />
                <Input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter components..."
                  className="pl-8"
                />
              </div>
              <div className="flex-1 overflow-y-auto space-y-1">
                {filteredElements.map((el) => (
                  <button
                    key={el.id}
                    onClick={() => setSelectedLearningElementId(el.id)}
                    className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-left text-xs transition-colors ${
                      selectedEl.id === el.id
                        ? 'bg-indigo-600/15 text-indigo-400 border border-indigo-500/30'
                        : 'hover:bg-[var(--sc-card)] text-[var(--sc-text)]'
                    }`}
                  >
                    <ElementIcon name={el.icon} className="w-4 h-4 shrink-0" />
                    <span className="truncate font-medium">{el.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Detail view */}
            <div className="lg:col-span-8 rounded-xl border border-[var(--sc-border)] bg-[var(--sc-sidebar)] p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[var(--sc-border)]">
                <div className="flex items-center gap-3">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center"
                    style={{
                      backgroundColor: `${selectedEl.defaultBorderColor}20`,
                      color: selectedEl.defaultBorderColor,
                    }}
                  >
                    <ElementIcon name={selectedEl.icon} className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold">{selectedEl.name}</h2>
                    <Badge variant="accent">{selectedEl.category}</Badge>
                  </div>
                </div>
                <Button
                  size="sm"
                  variant="primary"
                  onClick={() => {
                    addElementNode(selectedEl.id, { x: 240, y: 180 });
                    setCurrentPage('editor');
                  }}
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add to Studio Canvas
                </Button>
              </div>

              <div className="space-y-2">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-indigo-400 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" /> Definition
                </h3>
                <p className="text-sm leading-relaxed">{selectedEl.learning.definition}</p>
                <p className="text-xs text-[var(--sc-muted)] leading-relaxed">
                  {selectedEl.learning.whatItDoes} {selectedEl.learning.whyUsed}
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
                  How It Works
                </h3>
                <ol className="space-y-2">
                  {selectedEl.learning.howItWorks.map((step, i) => (
                    <li
                      key={i}
                      className="text-xs p-3 rounded-lg bg-[var(--sc-bg)] border border-[var(--sc-border)]"
                    >
                      <span className="font-bold text-cyan-400 mr-2">{i + 1}.</span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20">
                  <div className="text-xs font-semibold text-emerald-400 mb-2">Advantages</div>
                  <ul className="space-y-1 text-xs text-[var(--sc-muted)] list-disc pl-4">
                    {selectedEl.learning.advantages.map((a, i) => (
                      <li key={i}>{a}</li>
                    ))}
                  </ul>
                </div>
                <div className="p-4 rounded-xl bg-amber-500/5 border border-amber-500/20">
                  <div className="text-xs font-semibold text-amber-400 mb-2">Disadvantages</div>
                  <ul className="space-y-1 text-xs text-[var(--sc-muted)] list-disc pl-4">
                    {selectedEl.learning.disadvantages.map((d, i) => (
                      <li key={i}>{d}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-2">
                  Real-World Use Cases
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedEl.learning.realWorldExamples.map((ex, i) => (
                    <Badge key={i}>{ex}</Badge>
                  ))}
                </div>
              </div>

              {selectedEl.learning.interviewQuestions.length > 0 && (
                <div className="space-y-2">
                  <div className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
                    Common Interview Questions
                  </div>
                  {selectedEl.learning.interviewQuestions.map((iq, i) => (
                    <div
                      key={i}
                      className="p-3 rounded-lg bg-[var(--sc-bg)] border border-[var(--sc-border)] space-y-1"
                    >
                      <div className="text-xs font-semibold">Q: {iq.q}</div>
                      <div className="text-xs text-[var(--sc-muted)]">{iq.a}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
