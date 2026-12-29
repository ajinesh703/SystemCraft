import { Node, Edge } from '@xyflow/react';

const nodes: Node[] = [
  // --- Clients (left) ---
  {
    id: 'ms-web-client',
    type: 'systemNode',
    position: { x: 0, y: 120 },
    data: {
      label: 'Web Client',
      icon: 'webClient',
      color: '#6366F1',
    },
  },
  {
    id: 'ms-mobile-client',
    type: 'systemNode',
    position: { x: 0, y: 340 },
    data: {
      label: 'Mobile Client',
      icon: 'mobileClient',
      color: '#6366F1',
    },
  },

  // --- API Gateway ---
  {
    id: 'ms-api-gw',
    type: 'systemNode',
    position: { x: 260, y: 220 },
    data: {
      label: 'API Gateway',
      subtitle: 'Routing & auth',
      icon: 'apiGateway',
      color: '#3B82F6',
    },
  },

  // --- Auth Service (top) ---
  {
    id: 'ms-auth',
    type: 'systemNode',
    position: { x: 260, y: 0 },
    data: {
      label: 'Auth Service',
      subtitle: 'JWT / OAuth',
      icon: 'authService',
      color: '#E74C3C',
    },
  },

  // --- Microservices Cluster (group container) ---
  {
    id: 'ms-cluster',
    type: 'groupNode',
    position: { x: 480, y: 60 },
    data: {
      label: 'Microservices Cluster',
      icon: 'cloudBoundary',
      color: '#1E293B',
    },
    style: { width: 480, height: 420 },
  },

  // --- Services inside group ---
  {
    id: 'ms-user-svc',
    type: 'systemNode',
    position: { x: 30, y: 50 },
    parentId: 'ms-cluster',
    extent: 'parent' as const,
    data: {
      label: 'User Service',
      icon: 'microservice',
      color: '#3B82F6',
    },
  },
  {
    id: 'ms-order-svc',
    type: 'systemNode',
    position: { x: 30, y: 190 },
    parentId: 'ms-cluster',
    extent: 'parent' as const,
    data: {
      label: 'Order Service',
      icon: 'microservice',
      color: '#3B82F6',
    },
  },
  {
    id: 'ms-product-svc',
    type: 'systemNode',
    position: { x: 30, y: 330 },
    parentId: 'ms-cluster',
    extent: 'parent' as const,
    data: {
      label: 'Product Service',
      icon: 'microservice',
      color: '#3B82F6',
    },
  },
  {
    id: 'ms-notif-svc',
    type: 'systemNode',
    position: { x: 280, y: 190 },
    parentId: 'ms-cluster',
    extent: 'parent' as const,
    data: {
      label: 'Notification Service',
      subtitle: 'Email & push',
      icon: 'microservice',
      color: '#F59E0B',
    },
  },

  // --- Databases (right column, outside group) ---
  {
    id: 'ms-user-db',
    type: 'systemNode',
    position: { x: 1060, y: 80 },
    data: {
      label: 'User DB',
      subtitle: 'PostgreSQL',
      icon: 'sqlDatabase',
      color: '#10B981',
    },
  },
  {
    id: 'ms-order-db',
    type: 'systemNode',
    position: { x: 1060, y: 240 },
    data: {
      label: 'Order DB',
      subtitle: 'PostgreSQL',
      icon: 'sqlDatabase',
      color: '#10B981',
    },
  },
  {
    id: 'ms-product-db',
    type: 'systemNode',
    position: { x: 1060, y: 400 },
    data: {
      label: 'Product DB',
      subtitle: 'MongoDB',
      icon: 'noSqlDatabase',
      color: '#10B981',
    },
  },

  // --- Message Queue (bottom-center) ---
  {
    id: 'ms-mq',
    type: 'systemNode',
    position: { x: 480, y: 560 },
    data: {
      label: 'Message Queue',
      subtitle: 'RabbitMQ / Kafka',
      icon: 'messageQueue',
      color: '#8B5CF6',
    },
  },

  // --- External Service ---
  {
    id: 'ms-ext-email',
    type: 'systemNode',
    position: { x: 1060, y: 560 },
    data: {
      label: 'Email / SMS Provider',
      subtitle: 'SendGrid / Twilio',
      icon: 'externalService',
      color: '#F97316',
    },
  },
];

const edges: Edge[] = [
  // Clients → API GW
  {
    id: 'ms-e-web-gw',
    source: 'ms-web-client',
    target: 'ms-api-gw',
    type: 'smoothstep',
    markerEnd: { type: 'arrowclosed' as const },
    data: { edgeStyle: 'solid', arrowType: 'one-way' },
  },
  {
    id: 'ms-e-mobile-gw',
    source: 'ms-mobile-client',
    target: 'ms-api-gw',
    type: 'smoothstep',
    markerEnd: { type: 'arrowclosed' as const },
    data: { edgeStyle: 'solid', arrowType: 'one-way' },
  },

  // API GW → Auth
  {
    id: 'ms-e-gw-auth',
    source: 'ms-api-gw',
    target: 'ms-auth',
    type: 'smoothstep',
    markerEnd: { type: 'arrowclosed' as const },
    data: { edgeStyle: 'solid', arrowType: 'two-way' },
  },

  // API GW → Services
  {
    id: 'ms-e-gw-user',
    source: 'ms-api-gw',
    target: 'ms-user-svc',
    type: 'smoothstep',
    markerEnd: { type: 'arrowclosed' as const },
    data: { edgeStyle: 'solid', arrowType: 'one-way' },
  },
  {
    id: 'ms-e-gw-order',
    source: 'ms-api-gw',
    target: 'ms-order-svc',
    type: 'smoothstep',
    markerEnd: { type: 'arrowclosed' as const },
    data: { edgeStyle: 'solid', arrowType: 'one-way' },
  },
  {
    id: 'ms-e-gw-product',
    source: 'ms-api-gw',
    target: 'ms-product-svc',
    type: 'smoothstep',
    markerEnd: { type: 'arrowclosed' as const },
    data: { edgeStyle: 'solid', arrowType: 'one-way' },
  },

  // Services → DBs
  {
    id: 'ms-e-user-db',
    source: 'ms-user-svc',
    target: 'ms-user-db',
    type: 'smoothstep',
    markerEnd: { type: 'arrowclosed' as const },
    data: { edgeStyle: 'solid', arrowType: 'two-way' },
  },
  {
    id: 'ms-e-order-db',
    source: 'ms-order-svc',
    target: 'ms-order-db',
    type: 'smoothstep',
    markerEnd: { type: 'arrowclosed' as const },
    data: { edgeStyle: 'solid', arrowType: 'two-way' },
  },
  {
    id: 'ms-e-product-db',
    source: 'ms-product-svc',
    target: 'ms-product-db',
    type: 'smoothstep',
    markerEnd: { type: 'arrowclosed' as const },
    data: { edgeStyle: 'solid', arrowType: 'two-way' },
  },

  // Order Service → MQ (async)
  {
    id: 'ms-e-order-mq',
    source: 'ms-order-svc',
    target: 'ms-mq',
    label: 'Order events',
    type: 'smoothstep',
    animated: true,
    style: { strokeDasharray: '6 3' },
    markerEnd: { type: 'arrowclosed' as const },
    data: { edgeStyle: 'dashed', arrowType: 'one-way' },
  },

  // MQ → Notification Service (async)
  {
    id: 'ms-e-mq-notif',
    source: 'ms-mq',
    target: 'ms-notif-svc',
    label: 'Send notifications',
    type: 'smoothstep',
    animated: true,
    style: { strokeDasharray: '6 3' },
    markerEnd: { type: 'arrowclosed' as const },
    data: { edgeStyle: 'dashed', arrowType: 'one-way' },
  },

  // Notification Service → External
  {
    id: 'ms-e-notif-ext',
    source: 'ms-notif-svc',
    target: 'ms-ext-email',
    type: 'smoothstep',
    markerEnd: { type: 'arrowclosed' as const },
    data: { edgeStyle: 'solid', arrowType: 'one-way' },
  },
];

const microservicesTemplate = { nodes, edges };
export default microservicesTemplate;
