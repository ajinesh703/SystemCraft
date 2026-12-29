import { Node, Edge } from '@xyflow/react';
import youtubeTemplate from './youtubeArchitecture';
import upiTemplate from './upiPayment';
import urlShortenerTemplate from './urlShortener';
import microservicesTemplate from './microservicesArchitecture';

export interface Template {
  id: string;
  name: string;
  description: string;
  nodes: Node[];
  edges: Edge[];
}

export const templates: Template[] = [
  {
    id: 'youtube',
    name: 'How YouTube Works',
    description:
      'Video streaming platform architecture with CDN, transcoding, and recommendations',
    ...youtubeTemplate,
  },
  {
    id: 'upi',
    name: 'UPI Payment System',
    description:
      'Unified Payment Interface flow with NPCI switch and bank settlement',
    ...upiTemplate,
  },
  {
    id: 'url-shortener',
    name: 'URL Shortener',
    description:
      'Simple URL shortening service with caching and ID generation',
    ...urlShortenerTemplate,
  },
  {
    id: 'microservices',
    name: 'Basic Microservices',
    description:
      'Event-driven microservices with API gateway and message queue',
    ...microservicesTemplate,
  },
];

export default templates;
