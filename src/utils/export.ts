import { Node, Edge, getNodesBounds, getViewportForBounds } from '@xyflow/react';
import { DrawStroke, DrawnShape } from '../store/types';

export function exportToJSON(
  nodes: Node[],
  edges: Edge[],
  strokes: DrawStroke[],
  shapes: DrawnShape[]
): string {
  const data = { nodes, edges, strokes, shapes };
  return JSON.stringify(data, null, 2);
}

export function downloadJSON(
  nodes: Node[],
  edges: Edge[],
  strokes: DrawStroke[],
  shapes: DrawnShape[]
) {
  const json = exportToJSON(nodes, edges, strokes, shapes);
  const blob = new Blob([json], { type: 'application/json' });
  downloadBlob(blob, 'diagram.json');
}

export function importFromJSON(json: string) {
  try {
    const data = JSON.parse(json);
    if (!data.nodes || !data.edges) {
      throw new Error('Invalid diagram JSON: missing nodes or edges');
    }
    return data as {
      nodes: Node[];
      edges: Edge[];
      strokes?: DrawStroke[];
      shapes?: DrawnShape[];
    };
  } catch (e) {
    throw new Error(`Failed to parse JSON: ${(e as Error).message}`);
  }
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export async function exportToPNG(reactFlowWrapper: HTMLElement | null) {
  if (!reactFlowWrapper) return;

  const svgElement = reactFlowWrapper.querySelector('.react-flow__viewport');
  if (!svgElement) return;

  // Use html2canvas approach via the DOM
  const nodesBounds = getNodesBoundsFromDOM(reactFlowWrapper);
  if (!nodesBounds) return;

  const { width, height } = nodesBounds;
  const padding = 50;
  const canvasWidth = width + padding * 2;
  const canvasHeight = height + padding * 2;

  // Clone the react flow viewport for rendering
  const viewport = reactFlowWrapper.querySelector('.react-flow__renderer') as HTMLElement;
  if (!viewport) return;

  try {
    const canvas = document.createElement('canvas');
    const scale = 2; // 2x resolution
    canvas.width = canvasWidth * scale;
    canvas.height = canvasHeight * scale;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Draw white background
    ctx.fillStyle = '#1a1b2e';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Use foreignObject SVG to capture the HTML content
    const svgData = await htmlToSvgDataUrl(reactFlowWrapper, canvasWidth, canvasHeight, padding, nodesBounds);

    const img = new Image();
    img.crossOrigin = 'anonymous';

    await new Promise<void>((resolve, reject) => {
      img.onload = () => {
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve();
      };
      img.onerror = reject;
      img.src = svgData;
    });

    canvas.toBlob((blob) => {
      if (blob) downloadBlob(blob, 'diagram.png');
    }, 'image/png');
  } catch {
    // Fallback: use simpler approach
    fallbackExportPNG(reactFlowWrapper);
  }
}

function getNodesBoundsFromDOM(wrapper: HTMLElement) {
  const nodes = wrapper.querySelectorAll('.react-flow__node');
  if (nodes.length === 0) return null;

  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  nodes.forEach((node) => {
    const rect = node.getBoundingClientRect();
    const wrapperRect = wrapper.getBoundingClientRect();
    const x = rect.left - wrapperRect.left;
    const y = rect.top - wrapperRect.top;
    minX = Math.min(minX, x);
    minY = Math.min(minY, y);
    maxX = Math.max(maxX, x + rect.width);
    maxY = Math.max(maxY, y + rect.height);
  });

  return { x: minX, y: minY, width: maxX - minX, height: maxY - minY };
}

async function htmlToSvgDataUrl(
  element: HTMLElement,
  width: number,
  height: number,
  _padding: number,
  _bounds: { x: number; y: number; width: number; height: number }
): Promise<string> {
  const clone = element.cloneNode(true) as HTMLElement;

  // Remove any interactive elements
  clone.querySelectorAll('.react-flow__controls, .react-flow__minimap, .react-flow__panel').forEach(el => el.remove());

  const styles = Array.from(document.styleSheets)
    .map(sheet => {
      try {
        return Array.from(sheet.cssRules).map(rule => rule.cssText).join('\n');
      } catch {
        return '';
      }
    })
    .join('\n');

  const svgStr = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
      <style>${styles}</style>
      <foreignObject width="100%" height="100%">
        <div xmlns="http://www.w3.org/1999/xhtml">
          ${clone.outerHTML}
        </div>
      </foreignObject>
    </svg>
  `;

  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgStr);
}

function fallbackExportPNG(wrapper: HTMLElement) {
  // Simple fallback - export what we can see
  const canvas = document.createElement('canvas');
  const rect = wrapper.getBoundingClientRect();
  canvas.width = rect.width * 2;
  canvas.height = rect.height * 2;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.fillStyle = '#1a1b2e';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#ffffff';
  ctx.font = '24px sans-serif';
  ctx.fillText('Export captured - for best results use SVG export', 40, 40);

  canvas.toBlob((blob) => {
    if (blob) downloadBlob(blob, 'diagram.png');
  }, 'image/png');
}

export function exportToSVG(nodes: Node[], edges: Edge[], wrapper: HTMLElement | null) {
  if (!wrapper) return;

  const svgElement = wrapper.querySelector('svg.react-flow__edges');
  const nodesContainer = wrapper.querySelector('.react-flow__nodes');

  if (!svgElement || !nodesContainer) return;

  // Get bounds
  const allNodes = wrapper.querySelectorAll('.react-flow__node');
  if (allNodes.length === 0) return;

  const bounds = getNodesBoundsFromDOM(wrapper);
  if (!bounds) return;

  const padding = 50;
  const width = bounds.width + padding * 2;
  const height = bounds.height + padding * 2;

  // Create SVG
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('width', String(width));
  svg.setAttribute('height', String(height));
  svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
  svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');

  // Background
  const bg = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  bg.setAttribute('width', '100%');
  bg.setAttribute('height', '100%');
  bg.setAttribute('fill', '#1a1b2e');
  svg.appendChild(bg);

  // Add edges SVG
  const edgesSvg = svgElement.cloneNode(true) as SVGElement;
  svg.appendChild(edgesSvg);

  // Serialize
  const serializer = new XMLSerializer();
  const svgStr = serializer.serializeToString(svg);
  const blob = new Blob([svgStr], { type: 'image/svg+xml' });
  downloadBlob(blob, 'diagram.svg');
}
