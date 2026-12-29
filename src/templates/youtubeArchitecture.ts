import { Node, Edge } from '@xyflow/react';

const nodes: Node[] = [
  // --- Clients (left edge) ---
  {
    id: 'yt-web-client',
    type: 'systemNode',
    position: { x: 0, y: 100 },
    data: {
      label: 'Web Client',
      subtitle: 'Browser app',
      icon: 'webClient',
      color: '#6366F1',
    },
  },
  {
    id: 'yt-mobile-client',
    type: 'systemNode',
    position: { x: 0, y: 320 },
    data: {
      label: 'Mobile Client',
      subtitle: 'iOS / Android',
      icon: 'mobileClient',
      color: '#6366F1',
    },
  },

  // --- CDN (top-center) ---
  {
    id: 'yt-cdn',
    type: 'systemNode',
    position: { x: 280, y: 0 },
    data: {
      label: 'CDN',
      subtitle: 'Edge cache',
      icon: 'cdn',
      color: '#F59E0B',
    },
  },

  // --- Load Balancer ---
  {
    id: 'yt-lb',
    type: 'systemNode',
    position: { x: 280, y: 220 },
    data: {
      label: 'Load Balancer',
      subtitle: 'L7 balancer',
      icon: 'loadBalancer',
      color: '#3B82F6',
    },
  },

  // --- API Gateway ---
  {
    id: 'yt-api-gw',
    type: 'systemNode',
    position: { x: 500, y: 220 },
    data: {
      label: 'API Gateway',
      subtitle: 'Rate limiting & auth',
      icon: 'apiGateway',
      color: '#3B82F6',
    },
  },

  // --- Services (center-right) ---
  {
    id: 'yt-video-svc',
    type: 'systemNode',
    position: { x: 740, y: 120 },
    data: {
      label: 'Video Service',
      subtitle: 'Upload & stream',
      icon: 'server',
      color: '#3B82F6',
    },
  },
  {
    id: 'yt-rec-svc',
    type: 'systemNode',
    position: { x: 740, y: 340 },
    data: {
      label: 'Recommendation Service',
      subtitle: 'ML-powered',
      icon: 'server',
      color: '#3B82F6',
    },
  },
  {
    id: 'yt-transcode-svc',
    type: 'systemNode',
    position: { x: 740, y: 540 },
    data: {
      label: 'Transcoding Service',
      subtitle: 'FFmpeg workers',
      icon: 'container',
      color: '#3B82F6',
    },
  },

  // --- Data stores (right edge) ---
  {
    id: 'yt-obj-storage',
    type: 'systemNode',
    position: { x: 1060, y: 120 },
    data: {
      label: 'Object Storage',
      subtitle: 'Video blobs',
      icon: 'objectStorage',
      color: '#10B981',
    },
  },
  {
    id: 'yt-sql-db',
    type: 'systemNode',
    position: { x: 1060, y: 320 },
    data: {
      label: 'SQL Database',
      subtitle: 'Video metadata',
      icon: 'sqlDatabase',
      color: '#10B981',
    },
  },
  {
    id: 'yt-nosql-db',
    type: 'systemNode',
    position: { x: 1060, y: 500 },
    data: {
      label: 'NoSQL Database',
      subtitle: 'ML models & features',
      icon: 'noSqlDatabase',
      color: '#10B981',
    },
  },
  {
    id: 'yt-cache',
    type: 'systemNode',
    position: { x: 1060, y: 680 },
    data: {
      label: 'Cache',
      subtitle: 'User prefs & sessions',
      icon: 'cache',
      color: '#10B981',
    },
  },

  // --- Messaging ---
  {
    id: 'yt-mq',
    type: 'systemNode',
    position: { x: 500, y: 620 },
    data: {
      label: 'Message Queue',
      subtitle: 'Kafka / RabbitMQ',
      icon: 'messageQueue',
      color: '#8B5CF6',
    },
  },
];

const edges: Edge[] = [
  // Clients → CDN
  {
    id: 'yt-e-web-cdn',
    source: 'yt-web-client',
    target: 'yt-cdn',
    label: 'Static content',
    type: 'smoothstep',
    markerEnd: { type: 'arrowclosed' as const },
    data: { edgeStyle: 'solid', arrowType: 'one-way' },
  },
  {
    id: 'yt-e-mobile-cdn',
    source: 'yt-mobile-client',
    target: 'yt-cdn',
    type: 'smoothstep',
    markerEnd: { type: 'arrowclosed' as const },
    data: { edgeStyle: 'solid', arrowType: 'one-way' },
  },

  // Clients → Load Balancer
  {
    id: 'yt-e-web-lb',
    source: 'yt-web-client',
    target: 'yt-lb',
    label: 'API requests',
    type: 'smoothstep',
    markerEnd: { type: 'arrowclosed' as const },
    data: { edgeStyle: 'solid', arrowType: 'one-way' },
  },
  {
    id: 'yt-e-mobile-lb',
    source: 'yt-mobile-client',
    target: 'yt-lb',
    type: 'smoothstep',
    markerEnd: { type: 'arrowclosed' as const },
    data: { edgeStyle: 'solid', arrowType: 'one-way' },
  },

  // LB → API GW
  {
    id: 'yt-e-lb-gw',
    source: 'yt-lb',
    target: 'yt-api-gw',
    type: 'smoothstep',
    markerEnd: { type: 'arrowclosed' as const },
    data: { edgeStyle: 'solid', arrowType: 'one-way' },
  },

  // API GW → Services
  {
    id: 'yt-e-gw-video',
    source: 'yt-api-gw',
    target: 'yt-video-svc',
    type: 'smoothstep',
    markerEnd: { type: 'arrowclosed' as const },
    data: { edgeStyle: 'solid', arrowType: 'one-way' },
  },
  {
    id: 'yt-e-gw-rec',
    source: 'yt-api-gw',
    target: 'yt-rec-svc',
    type: 'smoothstep',
    markerEnd: { type: 'arrowclosed' as const },
    data: { edgeStyle: 'solid', arrowType: 'one-way' },
  },

  // Video Service → Transcoding (async)
  {
    id: 'yt-e-video-transcode',
    source: 'yt-video-svc',
    target: 'yt-transcode-svc',
    label: 'Raw video',
    type: 'smoothstep',
    animated: true,
    style: { strokeDasharray: '6 3' },
    markerEnd: { type: 'arrowclosed' as const },
    data: { edgeStyle: 'dashed', arrowType: 'one-way' },
  },

  // Video Service → Object Storage
  {
    id: 'yt-e-video-obj',
    source: 'yt-video-svc',
    target: 'yt-obj-storage',
    label: 'Store/retrieve video',
    type: 'smoothstep',
    markerEnd: { type: 'arrowclosed' as const },
    data: { edgeStyle: 'solid', arrowType: 'two-way' },
  },

  // Transcoding → Object Storage
  {
    id: 'yt-e-transcode-obj',
    source: 'yt-transcode-svc',
    target: 'yt-obj-storage',
    label: 'Processed video',
    type: 'smoothstep',
    markerEnd: { type: 'arrowclosed' as const },
    data: { edgeStyle: 'solid', arrowType: 'one-way' },
  },

  // Transcoding → Message Queue (async)
  {
    id: 'yt-e-transcode-mq',
    source: 'yt-transcode-svc',
    target: 'yt-mq',
    label: 'Job status',
    type: 'smoothstep',
    animated: true,
    style: { strokeDasharray: '6 3' },
    markerEnd: { type: 'arrowclosed' as const },
    data: { edgeStyle: 'dashed', arrowType: 'one-way' },
  },

  // Recommendation Service → Cache
  {
    id: 'yt-e-rec-cache',
    source: 'yt-rec-svc',
    target: 'yt-cache',
    label: 'User preferences',
    type: 'smoothstep',
    markerEnd: { type: 'arrowclosed' as const },
    data: { edgeStyle: 'solid', arrowType: 'two-way' },
  },

  // Recommendation Service → NoSQL
  {
    id: 'yt-e-rec-nosql',
    source: 'yt-rec-svc',
    target: 'yt-nosql-db',
    label: 'ML models',
    type: 'smoothstep',
    markerEnd: { type: 'arrowclosed' as const },
    data: { edgeStyle: 'solid', arrowType: 'two-way' },
  },

  // Video Service → SQL DB
  {
    id: 'yt-e-video-sql',
    source: 'yt-video-svc',
    target: 'yt-sql-db',
    label: 'Video metadata',
    type: 'smoothstep',
    markerEnd: { type: 'arrowclosed' as const },
    data: { edgeStyle: 'solid', arrowType: 'two-way' },
  },
];

const youtubeTemplate = { nodes, edges };
export default youtubeTemplate;
