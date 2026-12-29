import { Node, Edge } from '@xyflow/react';

export type ToolType = 'select' | 'pan' | 'draw' | 'shape' | 'text' | 'connector' | 'eraser';
export type ShapeType = 'rectangle' | 'circle' | 'diamond' | 'text' | 'stickyNote';
export type EdgeStyleType = 'default' | 'smoothstep' | 'straight';
export type ArrowType = 'one-way' | 'two-way' | 'none';
export type LineStyleType = 'solid' | 'dashed';

export interface DrawStroke {
  id: string;
  points: { x: number; y: number }[];
  color: string;
  width: number;
}

export interface DrawnShape {
  id: string;
  type: ShapeType;
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
  fill: string;
  strokeWidth: number;
  text?: string;
  rotation?: number;
}

export interface SystemNodeData {
  label: string;
  subtitle?: string;
  icon: string;
  color?: string;
  [key: string]: unknown;
}

export interface GroupNodeData {
  label: string;
  color?: string;
  [key: string]: unknown;
}

export interface CustomEdgeData {
  edgeStyle?: LineStyleType;
  arrowType?: ArrowType;
  [key: string]: unknown;
}

export interface HistoryEntry {
  nodes: Node[];
  edges: Edge[];
  strokes: DrawStroke[];
  shapes: DrawnShape[];
}

export interface ComponentItem {
  id: string;
  label: string;
  icon: string;
  category: string;
}

export const COMPONENT_LIBRARY: { category: string; items: ComponentItem[] }[] = [
  {
    category: 'Compute',
    items: [
      { id: 'server', label: 'Server', icon: 'server', category: 'Compute' },
      { id: 'loadBalancer', label: 'Load Balancer', icon: 'loadBalancer', category: 'Compute' },
      { id: 'apiGateway', label: 'API Gateway', icon: 'apiGateway', category: 'Compute' },
      { id: 'container', label: 'Container/Pod', icon: 'container', category: 'Compute' },
      { id: 'serverless', label: 'Serverless Function', icon: 'serverless', category: 'Compute' },
      { id: 'cdn', label: 'CDN', icon: 'cdn', category: 'Compute' },
    ],
  },
  {
    category: 'Storage / Database',
    items: [
      { id: 'sqlDatabase', label: 'SQL Database', icon: 'sqlDatabase', category: 'Storage / Database' },
      { id: 'noSqlDatabase', label: 'NoSQL Database', icon: 'noSqlDatabase', category: 'Storage / Database' },
      { id: 'cache', label: 'Cache (Redis)', icon: 'cache', category: 'Storage / Database' },
      { id: 'objectStorage', label: 'Object Storage', icon: 'objectStorage', category: 'Storage / Database' },
      { id: 'dataWarehouse', label: 'Data Warehouse', icon: 'dataWarehouse', category: 'Storage / Database' },
    ],
  },
  {
    category: 'Messaging',
    items: [
      { id: 'messageQueue', label: 'Message Queue', icon: 'messageQueue', category: 'Messaging' },
      { id: 'pubSub', label: 'Pub/Sub', icon: 'pubSub', category: 'Messaging' },
      { id: 'webhook', label: 'Webhook', icon: 'webhook', category: 'Messaging' },
    ],
  },
  {
    category: 'Networking',
    items: [
      { id: 'firewall', label: 'Firewall', icon: 'firewall', category: 'Networking' },
      { id: 'dns', label: 'DNS', icon: 'dns', category: 'Networking' },
      { id: 'vpn', label: 'VPN', icon: 'vpn', category: 'Networking' },
      { id: 'router', label: 'Router', icon: 'router', category: 'Networking' },
    ],
  },
  {
    category: 'Client',
    items: [
      { id: 'webClient', label: 'Web Client', icon: 'webClient', category: 'Client' },
      { id: 'mobileClient', label: 'Mobile Client', icon: 'mobileClient', category: 'Client' },
      { id: 'browser', label: 'Browser', icon: 'browser', category: 'Client' },
    ],
  },
  {
    category: 'Generic',
    items: [
      { id: 'user', label: 'User / Actor', icon: 'user', category: 'Generic' },
      { id: 'externalService', label: 'External Service', icon: 'externalService', category: 'Generic' },
      { id: 'microservice', label: 'Microservice', icon: 'microservice', category: 'Generic' },
      { id: 'cloudBoundary', label: 'Cloud Boundary', icon: 'cloudBoundary', category: 'Generic' },
    ],
  },
  {
    category: 'Auth / Security',
    items: [
      { id: 'authService', label: 'Auth Service', icon: 'authService', category: 'Auth / Security' },
      { id: 'oauthProvider', label: 'OAuth Provider', icon: 'oauthProvider', category: 'Auth / Security' },
      { id: 'encryption', label: 'Encryption / Key Vault', icon: 'encryption', category: 'Auth / Security' },
    ],
  },
];
