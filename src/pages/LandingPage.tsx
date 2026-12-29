import React from 'react';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { useDiagramStore } from '@/store/useDiagramStore';
import { ELEMENT_CATEGORIES, SYSTEM_ELEMENTS } from '@/data/elements';
import { ARCHITECTURE_TEMPLATES } from '@/data/templates';
import { Badge, Button } from '@/components/ui/primitives';
import { ElementIcon } from '@/components/icons/ElementIcon';
import {
  ArrowRight,
  BookOpen,
  Boxes,
  Download,
  Layers,
  LayoutTemplate,
  PenTool,
  Sparkles,
  Workflow,
  Zap,
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  const { setCurrentPage, loadTemplate } = useDiagramStore();

  return (
    <div className="min-h-screen bg-[var(--sc-bg)] text-[var(--sc-text)] flex flex-col">
      <SiteHeader />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 pt-16 pb-14 text-center">
        <Badge variant="primary" className="mb-4">
          SystemCraft – System Design Studio
        </Badge>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight max-w-3xl mx-auto leading-tight">
          Design, Understand, and Export{' '}
          <span className="text-indigo-400">Production Architectures</span>
        </h1>
        <p className="text-sm sm:text-base text-[var(--sc-muted)] max-w-2xl mx-auto mt-4 leading-relaxed">
          An interactive system design diagram studio and learning platform for developers,
          students, and software engineers. Drag 110+ infrastructure blocks onto an infinite
          canvas, inspect how every component works, and export crisp PNG, SVG, PDF, or JSON.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 mt-7">
          <Button size="lg" variant="primary" onClick={() => setCurrentPage('editor')}>
            <PenTool className="w-4 h-4" />
            Open Diagram Studio
          </Button>
          <Button size="lg" variant="outline" onClick={() => setCurrentPage('templates')}>
            <LayoutTemplate className="w-4 h-4" />
            Explore 20 Templates
          </Button>
          <Button size="lg" variant="secondary" onClick={() => setCurrentPage('learn')}>
            <BookOpen className="w-4 h-4" />
            Learning Center
          </Button>
        </div>

        {/* Interactive Editor Preview Card */}
        <div className="mt-12 rounded-2xl border border-[var(--sc-border)] bg-[var(--sc-sidebar)] shadow-2xl overflow-hidden text-left">
          <div className="h-10 px-4 border-b border-[var(--sc-border)] bg-[var(--sc-card)] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
              <span className="ml-2 text-xs text-[var(--sc-muted)] font-mono">
                url-shortener-architecture.systemcraft
              </span>
            </div>
            <Button size="xs" variant="primary" onClick={() => setCurrentPage('editor')}>
              Edit Live Canvas <ArrowRight className="w-3 h-3" />
            </Button>
          </div>

          <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-4 gap-4 items-center bg-[var(--sc-bg)]">
            {[
              { title: 'Web Client', sub: 'HTTPS / Browser', icon: 'Globe', color: '#3B82F6' },
              { title: 'API Gateway', sub: 'Auth & Rate Limit', icon: 'Webhook', color: '#6366F1' },
              { title: 'Redirect Service', sub: 'Base62 Lookup', icon: 'Boxes', color: '#818CF8' },
              { title: 'Redis + DynamoDB', sub: '<1ms Cache + Store', icon: 'Zap', color: '#EF4444' },
            ].map((node) => (
              <div
                key={node.title}
                onClick={() => setCurrentPage('editor')}
                className="p-4 rounded-xl border bg-[var(--sc-sidebar)] hover:border-indigo-500 transition-colors cursor-pointer flex items-center gap-3"
                style={{ borderColor: `${node.color}66` }}
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                  style={{ backgroundColor: `${node.color}20`, color: node.color }}
                >
                  <ElementIcon name={node.icon} className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold">{node.title}</div>
                  <div className="text-[11px] text-[var(--sc-muted)]">{node.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Features */}
      <section className="max-w-7xl mx-auto px-4 py-12 w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              icon: Workflow,
              title: 'Infinite Interactive Canvas',
              desc: 'Drag & drop blocks, connect with 6 connector styles, resize, group, align, auto-layout with Dagre, undo/redo, and use keyboard shortcuts.',
            },
            {
              icon: BookOpen,
              title: 'Built-In Learning Mode',
              desc: 'Click any component to read its definition, how it works step-by-step, trade-offs, real-world use cases, and interview Q&As.',
            },
            {
              icon: Download,
              title: 'Multi-Format Export & Local Save',
              desc: 'Export diagrams in PNG (transparent & retina), SVG, PDF (A4/Letter/16:9), or portable JSON with automatic local project saving.',
            },
          ].map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="p-5 rounded-xl border border-[var(--sc-border)] bg-[var(--sc-sidebar)] space-y-2"
              >
                <div className="w-9 h-9 rounded-lg bg-indigo-500/15 text-indigo-400 flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-semibold">{f.title}</h3>
                <p className="text-xs text-[var(--sc-muted)] leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Component Categories */}
      <section className="max-w-7xl mx-auto px-4 py-10 w-full">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-xl font-bold">10 System Design Categories</h2>
            <p className="text-xs text-[var(--sc-muted)] mt-0.5">
              {SYSTEM_ELEMENTS.length} production-grade blocks ready to drag onto your canvas.
            </p>
          </div>
          <Button size="sm" variant="outline" onClick={() => setCurrentPage('components')}>
            View All Components <ArrowRight className="w-3.5 h-3.5" />
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {ELEMENT_CATEGORIES.map((cat) => {
            const count = SYSTEM_ELEMENTS.filter((e) => e.category === cat).length;
            return (
              <button
                key={cat}
                onClick={() => setCurrentPage('components')}
                className="p-4 rounded-xl border border-[var(--sc-border)] bg-[var(--sc-sidebar)] hover:border-indigo-500/60 text-left transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <Boxes className="w-4 h-4 text-cyan-400" />
                  <Badge>{count}</Badge>
                </div>
                <div className="text-xs font-semibold leading-snug">{cat}</div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Prebuilt Templates Showcase */}
      <section className="max-w-7xl mx-auto px-4 py-10 w-full">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-xl font-bold">20 Prebuilt Reference Architectures</h2>
            <p className="text-xs text-[var(--sc-muted)] mt-0.5">
              Educational reference diagrams for classic system design interviews.
            </p>
          </div>
          <Button size="sm" variant="outline" onClick={() => setCurrentPage('templates')}>
            Browse All 20 <ArrowRight className="w-3.5 h-3.5" />
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ARCHITECTURE_TEMPLATES.slice(0, 8).map((tpl) => (
            <div
              key={tpl.id}
              className="p-4 rounded-xl border border-[var(--sc-border)] bg-[var(--sc-sidebar)] flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-xs font-semibold">{tpl.name}</span>
                  <Badge variant="accent">{tpl.difficulty}</Badge>
                </div>
                <p className="text-[11px] text-[var(--sc-muted)] line-clamp-2">
                  {tpl.description}
                </p>
              </div>
              <Button size="sm" variant="default" onClick={() => loadTemplate(tpl)}>
                <Layers className="w-3.5 h-3.5" />
                Load in Studio
              </Button>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 py-14 w-full">
        <div className="p-8 rounded-2xl border border-indigo-500/30 bg-indigo-600/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-400">
              <Sparkles className="w-4 h-4" />
              Ready for your next architecture review or interview?
            </div>
            <h3 className="text-xl font-bold">Start building in SystemCraft Studio</h3>
            <p className="text-xs text-[var(--sc-muted)]">
              No sign-up required. Everything runs fast in your browser with local persistence.
            </p>
          </div>
          <Button size="lg" variant="primary" onClick={() => setCurrentPage('editor')}>
            <Zap className="w-4 h-4" />
            Launch Diagram Studio
          </Button>
        </div>
      </section>
    </div>
  );
};
