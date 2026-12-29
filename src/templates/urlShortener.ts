import { Node, Edge } from '@xyflow/react';

const nodes: Node[] = [
  // --- Client (left) ---
  {
    id: 'url-browser',
    type: 'systemNode',
    position: { x: 0, y: 180 },
    data: {
      label: 'Browser',
      subtitle: 'Client',
      icon: 'browser',
      color: '#6366F1',
    },
  },

  // --- CDN (top-left) ---
  {
    id: 'url-cdn',
    type: 'systemNode',
    position: { x: 0, y: 0 },
    data: {
      label: 'CDN',
      subtitle: 'Short-link redirect',
      icon: 'cdn',
      color: '#F59E0B',
    },
  },

  // --- Load Balancer ---
  {
    id: 'url-lb',
    type: 'systemNode',
    position: { x: 240, y: 180 },
    data: {
      label: 'Load Balancer',
      icon: 'loadBalancer',
      color: '#3B82F6',
    },
  },

  // --- App Server (center) ---
  {
    id: 'url-app',
    type: 'systemNode',
    position: { x: 460, y: 180 },
    data: {
      label: 'App Server',
      subtitle: 'Shortening & redirect logic',
      icon: 'server',
      color: '#3B82F6',
    },
  },

  // --- Cache (top-right) ---
  {
    id: 'url-cache',
    type: 'systemNode',
    position: { x: 700, y: 0 },
    data: {
      label: 'Redis',
      subtitle: 'URL cache',
      icon: 'cache',
      color: '#10B981',
    },
  },

  // --- SQL Database (right) ---
  {
    id: 'url-sql',
    type: 'systemNode',
    position: { x: 700, y: 180 },
    data: {
      label: 'SQL Database',
      subtitle: 'URL mappings',
      icon: 'sqlDatabase',
      color: '#10B981',
    },
  },

  // --- ID Generator (bottom-right) ---
  {
    id: 'url-idgen',
    type: 'systemNode',
    position: { x: 700, y: 370 },
    data: {
      label: 'ID Generator',
      subtitle: 'Snowflake / Base62',
      icon: 'microservice',
      color: '#8B5CF6',
    },
  },
];

const edges: Edge[] = [
  // Browser → LB
  {
    id: 'url-e-browser-lb',
    source: 'url-browser',
    target: 'url-lb',
    type: 'smoothstep',
    markerEnd: { type: 'arrowclosed' as const },
    data: { edgeStyle: 'solid', arrowType: 'one-way' },
  },

  // LB → App
  {
    id: 'url-e-lb-app',
    source: 'url-lb',
    target: 'url-app',
    type: 'smoothstep',
    markerEnd: { type: 'arrowclosed' as const },
    data: { edgeStyle: 'solid', arrowType: 'one-way' },
  },

  // App → Cache
  {
    id: 'url-e-app-cache',
    source: 'url-app',
    target: 'url-cache',
    label: 'Check cache',
    type: 'smoothstep',
    markerEnd: { type: 'arrowclosed' as const },
    data: { edgeStyle: 'solid', arrowType: 'one-way' },
  },

  // Cache → App (cache hit return)
  {
    id: 'url-e-cache-app',
    source: 'url-cache',
    target: 'url-app',
    label: 'Cache hit',
    type: 'smoothstep',
    animated: true,
    style: { strokeDasharray: '6 3' },
    markerEnd: { type: 'arrowclosed' as const },
    data: { edgeStyle: 'dashed', arrowType: 'one-way' },
  },

  // App → SQL
  {
    id: 'url-e-app-sql',
    source: 'url-app',
    target: 'url-sql',
    label: 'Lookup/store URL',
    type: 'smoothstep',
    markerEnd: { type: 'arrowclosed' as const },
    data: { edgeStyle: 'solid', arrowType: 'two-way' },
  },

  // App → ID Gen
  {
    id: 'url-e-app-idgen',
    source: 'url-app',
    target: 'url-idgen',
    label: 'Generate short ID',
    type: 'smoothstep',
    markerEnd: { type: 'arrowclosed' as const },
    data: { edgeStyle: 'solid', arrowType: 'one-way' },
  },

  // CDN → App (redirect)
  {
    id: 'url-e-cdn-app',
    source: 'url-cdn',
    target: 'url-app',
    label: 'Redirect',
    type: 'smoothstep',
    markerEnd: { type: 'arrowclosed' as const },
    data: { edgeStyle: 'solid', arrowType: 'one-way' },
  },
];

const urlShortenerTemplate = { nodes, edges };
export default urlShortenerTemplate;
