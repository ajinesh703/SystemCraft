import { Node, Edge } from '@xyflow/react';

const nodes: Node[] = [
  // --- Payer (left) ---
  {
    id: 'upi-payer',
    type: 'systemNode',
    position: { x: 0, y: 200 },
    data: {
      label: 'Mobile Client',
      subtitle: 'Payer App (GPay/PhonePe)',
      icon: 'mobileClient',
      color: '#6366F1',
    },
  },

  // --- Gateway layer ---
  {
    id: 'upi-api-gw',
    type: 'systemNode',
    position: { x: 260, y: 200 },
    data: {
      label: 'API Gateway',
      subtitle: 'Payment gateway',
      icon: 'apiGateway',
      color: '#E67E22',
    },
  },

  // --- Auth & encryption (top) ---
  {
    id: 'upi-auth',
    type: 'systemNode',
    position: { x: 260, y: 0 },
    data: {
      label: 'Auth Service',
      subtitle: 'UPI PIN verification',
      icon: 'authService',
      color: '#E74C3C',
    },
  },
  {
    id: 'upi-encryption',
    type: 'systemNode',
    position: { x: 0, y: 0 },
    data: {
      label: 'Key Vault',
      subtitle: 'HSM encryption keys',
      icon: 'encryption',
      color: '#E74C3C',
    },
  },

  // --- NPCI Switch (center) ---
  {
    id: 'upi-npci',
    type: 'systemNode',
    position: { x: 520, y: 200 },
    data: {
      label: 'NPCI Switch',
      subtitle: 'Central routing engine',
      icon: 'server',
      color: '#D35400',
    },
  },

  // --- Bank databases (right) ---
  {
    id: 'upi-issuing-db',
    type: 'systemNode',
    position: { x: 800, y: 100 },
    data: {
      label: 'Issuing Bank DB',
      subtitle: 'Payer account ledger',
      icon: 'sqlDatabase',
      color: '#27AE60',
    },
  },
  {
    id: 'upi-beneficiary-db',
    type: 'systemNode',
    position: { x: 800, y: 300 },
    data: {
      label: 'Beneficiary Bank DB',
      subtitle: 'Payee account ledger',
      icon: 'sqlDatabase',
      color: '#27AE60',
    },
  },

  // --- Async settlement pipeline (bottom) ---
  {
    id: 'upi-mq',
    type: 'systemNode',
    position: { x: 520, y: 440 },
    data: {
      label: 'Message Queue',
      subtitle: 'Transaction log stream',
      icon: 'messageQueue',
      color: '#8E44AD',
    },
  },
  {
    id: 'upi-settlement',
    type: 'systemNode',
    position: { x: 800, y: 440 },
    data: {
      label: 'Settlement Service',
      subtitle: 'End-of-day batch',
      icon: 'server',
      color: '#D35400',
    },
  },
];

const edges: Edge[] = [
  // Payer → API GW
  {
    id: 'upi-e-payer-gw',
    source: 'upi-payer',
    target: 'upi-api-gw',
    label: 'Payment request',
    type: 'smoothstep',
    markerEnd: { type: 'arrowclosed' as const },
    data: { edgeStyle: 'solid', arrowType: 'one-way' },
  },

  // API GW → Auth
  {
    id: 'upi-e-gw-auth',
    source: 'upi-api-gw',
    target: 'upi-auth',
    label: 'Verify PIN',
    type: 'smoothstep',
    markerEnd: { type: 'arrowclosed' as const },
    data: { edgeStyle: 'solid', arrowType: 'two-way' },
  },

  // Auth → Encryption
  {
    id: 'upi-e-auth-enc',
    source: 'upi-auth',
    target: 'upi-encryption',
    label: 'Decrypt credentials',
    type: 'smoothstep',
    markerEnd: { type: 'arrowclosed' as const },
    data: { edgeStyle: 'solid', arrowType: 'two-way' },
  },

  // API GW → NPCI Switch
  {
    id: 'upi-e-gw-npci',
    source: 'upi-api-gw',
    target: 'upi-npci',
    type: 'smoothstep',
    markerEnd: { type: 'arrowclosed' as const },
    data: { edgeStyle: 'solid', arrowType: 'one-way' },
  },

  // NPCI → Issuing Bank
  {
    id: 'upi-e-npci-issuing',
    source: 'upi-npci',
    target: 'upi-issuing-db',
    label: 'Debit',
    type: 'smoothstep',
    markerEnd: { type: 'arrowclosed' as const },
    data: { edgeStyle: 'solid', arrowType: 'one-way' },
  },

  // NPCI → Beneficiary Bank
  {
    id: 'upi-e-npci-beneficiary',
    source: 'upi-npci',
    target: 'upi-beneficiary-db',
    label: 'Credit',
    type: 'smoothstep',
    markerEnd: { type: 'arrowclosed' as const },
    data: { edgeStyle: 'solid', arrowType: 'one-way' },
  },

  // NPCI → MQ (async)
  {
    id: 'upi-e-npci-mq',
    source: 'upi-npci',
    target: 'upi-mq',
    label: 'Transaction log',
    type: 'smoothstep',
    animated: true,
    style: { strokeDasharray: '6 3' },
    markerEnd: { type: 'arrowclosed' as const },
    data: { edgeStyle: 'dashed', arrowType: 'one-way' },
  },

  // MQ → Settlement (async)
  {
    id: 'upi-e-mq-settle',
    source: 'upi-mq',
    target: 'upi-settlement',
    label: 'Batch settle',
    type: 'smoothstep',
    animated: true,
    style: { strokeDasharray: '6 3' },
    markerEnd: { type: 'arrowclosed' as const },
    data: { edgeStyle: 'dashed', arrowType: 'one-way' },
  },
];

const upiTemplate = { nodes, edges };
export default upiTemplate;
