import React, { useState } from 'react';
import { toPng, toSvg } from 'html-to-image';
import { jsPDF } from 'jspdf';
import { useDiagramStore } from '@/store/useDiagramStore';
import { Button, Modal, Select } from '@/components/ui/primitives';
import { Download, FileCode, FileImage, FileText, Loader2 } from 'lucide-react';

type ExportFormat = 'png' | 'svg' | 'pdf' | 'json';
type PdfSize = 'a4' | 'letter' | 'a3' | '16:9';

export const ExportModal: React.FC<{
  open: boolean;
  onClose: () => void;
  canvasRef: React.RefObject<HTMLDivElement | null>;
}> = ({ open, onClose, canvasRef }) => {
  const { projectName, exportProjectJson, theme, nodes } = useDiagramStore();

  const [format, setFormat] = useState<ExportFormat>('png');
  const [transparentBg, setTransparentBg] = useState(false);
  const [includeGrid, setIncludeGrid] = useState(true);
  const [scale, setScale] = useState<number>(2);
  const [pdfSize, setPdfSize] = useState<PdfSize>('a4');
  const [selectedOnly, setSelectedOnly] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const safeFilename = (ext: string) =>
    `${(projectName || 'systemcraft-diagram')
      .toLowerCase()
      .replace(/[^a-z0-9-_]+/g, '-')}.${ext}`;

  const downloadDataUrl = (dataUrl: string, filename: string) => {
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = filename;
    a.click();
  };

  const handleExport = async () => {
    setError(null);

    if (format === 'json') {
      const json = exportProjectJson();
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      downloadDataUrl(url, safeFilename('json'));
      URL.revokeObjectURL(url);
      onClose();
      return;
    }

    const viewport = canvasRef.current?.querySelector('.react-flow__viewport') as HTMLElement | null;
    const targetEl = viewport ?? canvasRef.current;
    if (!targetEl) {
      setError('Canvas element not found.');
      return;
    }

    setExporting(true);
    try {
      const selectedIds = new Set(nodes.filter((n) => n.selected).map((n) => n.id));
      const filterNode = (node: HTMLElement) => {
        if (node.classList?.contains('react-flow__controls')) return false;
        if (node.classList?.contains('react-flow__minimap')) return false;
        if (!includeGrid && node.classList?.contains('react-flow__background')) return false;
        if (selectedOnly && selectedIds.size > 0 && node.dataset?.id) {
          return selectedIds.has(node.dataset.id);
        }
        return true;
      };

      const bgColor =
        format === 'png' && transparentBg
          ? 'transparent'
          : theme === 'dark'
          ? '#000000'
          : '#F4F4F5';

      if (format === 'png') {
        const dataUrl = await toPng(canvasRef.current!, {
          backgroundColor: bgColor,
          pixelRatio: scale,
          filter: filterNode,
        });
        downloadDataUrl(dataUrl, safeFilename('png'));
      } else if (format === 'svg') {
        const dataUrl = await toSvg(canvasRef.current!, {
          backgroundColor: theme === 'dark' ? '#000000' : '#F4F4F5',
          filter: filterNode,
        });
        downloadDataUrl(dataUrl, safeFilename('svg'));
      } else if (format === 'pdf') {
        const dataUrl = await toPng(canvasRef.current!, {
          backgroundColor: theme === 'dark' ? '#000000' : '#F4F4F5',
          pixelRatio: 2,
          filter: filterNode,
        });
        const formatMap: Record<PdfSize, string | [number, number]> = {
          a4: 'a4',
          letter: 'letter',
          a3: 'a3',
          '16:9': [1920, 1080],
        };
        const pdf = new jsPDF({
          orientation: 'landscape',
          unit: pdfSize === '16:9' ? 'px' : 'mm',
          format: formatMap[pdfSize],
        });
        const pageW = pdf.internal.pageSize.getWidth();
        const pageH = pdf.internal.pageSize.getHeight();
        pdf.addImage(dataUrl, 'PNG', 0, 0, pageW, pageH);
        pdf.save(safeFilename('pdf'));
      }
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Export failed');
    } finally {
      setExporting(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Export & Download Diagram"
      description="Export high-resolution images, vector graphics, PDFs, or editable JSON."
    >
      <div className="space-y-4">
        <div className="grid grid-cols-4 gap-2">
          {(
            [
              { id: 'png', label: 'PNG', icon: FileImage },
              { id: 'svg', label: 'SVG', icon: FileCode },
              { id: 'pdf', label: 'PDF', icon: FileText },
              { id: 'json', label: 'JSON', icon: FileCode },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setFormat(item.id)}
                className={`p-3 rounded-lg border flex flex-col items-center gap-1.5 text-xs font-medium transition-colors ${
                  format === item.id
                    ? 'border-indigo-500 bg-indigo-500/15 text-indigo-400'
                    : 'border-[var(--sc-border)] bg-[var(--sc-bg)] text-[var(--sc-muted)] hover:text-[var(--sc-text)]'
                }`}
              >
                <Icon className="w-5 h-5" />
                {item.label}
              </button>
            );
          })}
        </div>

        {format !== 'json' && (
          <div className="space-y-3 p-3 rounded-lg bg-[var(--sc-bg)] border border-[var(--sc-border)]">
            {format === 'png' && (
              <>
                <label className="flex items-center justify-between text-xs cursor-pointer">
                  <span>Transparent Background</span>
                  <input
                    type="checkbox"
                    checked={transparentBg}
                    onChange={(e) => setTransparentBg(e.target.checked)}
                    className="w-4 h-4 accent-indigo-500"
                  />
                </label>
                <div className="flex items-center justify-between text-xs">
                  <span>Resolution Scale</span>
                  <Select
                    value={String(scale)}
                    onChange={(e) => setScale(Number(e.target.value))}
                    className="w-28"
                  >
                    <option value="1">1x (Standard)</option>
                    <option value="2">2x (Retina)</option>
                    <option value="3">3x (Ultra HD)</option>
                  </Select>
                </div>
              </>
            )}

            {format === 'pdf' && (
              <div className="flex items-center justify-between text-xs">
                <span>Page Size</span>
                <Select
                  value={pdfSize}
                  onChange={(e) => setPdfSize(e.target.value as PdfSize)}
                  className="w-36"
                >
                  <option value="a4">A4 Landscape</option>
                  <option value="letter">US Letter</option>
                  <option value="a3">A3 Poster</option>
                  <option value="16:9">16:9 Slide</option>
                </Select>
              </div>
            )}

            <label className="flex items-center justify-between text-xs cursor-pointer">
              <span>Include Background Grid</span>
              <input
                type="checkbox"
                checked={includeGrid}
                onChange={(e) => setIncludeGrid(e.target.checked)}
                className="w-4 h-4 accent-indigo-500"
              />
            </label>

            <label className="flex items-center justify-between text-xs cursor-pointer">
              <span>Export Selected Components Only</span>
              <input
                type="checkbox"
                checked={selectedOnly}
                onChange={(e) => setSelectedOnly(e.target.checked)}
                className="w-4 h-4 accent-indigo-500"
              />
            </label>
          </div>
        )}

        {error && (
          <div className="text-xs text-red-400 bg-red-500/10 border border-red-500/30 rounded-md p-2">
            {error}
          </div>
        )}

        <div className="flex justify-end gap-2">
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleExport} disabled={exporting}>
            {exporting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Exporting...
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                Download {format.toUpperCase()}
              </>
            )}
          </Button>
        </div>
      </div>
    </Modal>
  );
};
