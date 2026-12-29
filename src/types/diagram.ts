import type { Edge, Node } from '@xyflow/react';

export type AppPage =
  | 'landing'
  | 'editor'
  | 'components'
  | 'learn'
  | 'templates'
  | 'projects'
  | 'docs';

export type ElementCategory =
  | 'Client & User Components'
  | 'Load Balancing & Traffic Management'
  | 'Backend & Application Services'
  | 'Databases & Storage'
  | 'Messaging & Event-Driven Architecture'
  | 'Networking & Communication'
  | 'Cloud Infrastructure'
  | 'Monitoring & Security'
  | 'Data Processing & Analytics'
  | 'System Architecture Blocks';

export type NodeKind =
  | 'systemNode'
  | 'groupNode'
  | 'annotationNode'
  | 'textNode'
  | 'dividerNode'
  | 'shapeNode'
  | 'freehandNode';

export type ShapeType = 'rectangle' | 'circle' | 'diamond' | 'rounded';
export type DrawTool = 'select' | 'rectangle' | 'circle' | 'diamond' | 'freehand';

export interface LearningContent {
  definition: string;
  whatItDoes: string;
  whyUsed: string;
  howItWorks: string[];
  advantages: string[];
  disadvantages: string[];
  realWorldExamples: string[];
  whenToUse: string;
  interviewQuestions: { q: string; a: string }[];
}

export interface SystemElementDef {
  id: string;
  name: string;
  category: ElementCategory;
  subcategory?: string;
  icon: string;
  nodeKind: NodeKind;
  defaultColor: string;
  defaultBorderColor: string;
  description: string;
  defaultWidth?: number;
  defaultHeight?: number;
  learning: LearningContent;
}

export interface SystemNodeData extends Record<string, unknown> {
  elementId: string;
  label: string;
  description: string;
  icon: string;
  category: ElementCategory;
  bgColor: string;
  borderColor: string;
  borderRadius: number;
  fontSize: number;
  fontColor: string;
  notes: string;
  isGroup?: boolean;
  isCustom?: boolean;
  shapeType?: ShapeType;
  svgPath?: string;
  strokeWidth?: number;
  showLabel?: boolean;
  showDescription?: boolean;
}

export type ConnectionType =
  | 'solid-arrow'
  | 'dashed-arrow'
  | 'dotted-line'
  | 'bidirectional-arrow'
  | 'no-arrow'
  | 'thick-arrow';

export type LineStyle = 'solid' | 'dashed' | 'dotted';
export type ArrowDirection = 'forward' | 'backward' | 'both' | 'none';

export interface SystemEdgeData extends Record<string, unknown> {
  connectionType: ConnectionType;
  color: string;
  thickness: number;
  lineStyle: LineStyle;
  direction: ArrowDirection;
  label: string;
  animated: boolean;
}

export type SystemNode = Node<SystemNodeData>;
export type SystemEdge = Edge<SystemEdgeData>;

export interface DiagramProject {
  id: string;
  name: string;
  description: string;
  nodes: SystemNode[];
  edges: SystemEdge[];
  createdAt: number;
  updatedAt: number;
  templateId?: string;
}

export interface ArchitectureTemplate {
  id: string;
  name: string;
  category: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  description: string;
  tags: string[];
  disclaimer: string;
  nodes: SystemNode[];
  edges: SystemEdge[];
}
