import React from 'react';
import { IconProps } from './types';

export const ServerIcon: React.FC<IconProps> = ({
  size = 24,
  color = 'currentColor',
  className,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth={1.75}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    {/* Server rack box */}
    <rect x="4" y="2" width="16" height="20" rx="2" />
    {/* Horizontal divider lines */}
    <line x1="4" y1="8.5" x2="20" y2="8.5" />
    <line x1="4" y1="15" x2="20" y2="15" />
    {/* Drive indicators */}
    <circle cx="7" cy="5.25" r="0.75" fill={color} stroke="none" />
    <circle cx="7" cy="11.75" r="0.75" fill={color} stroke="none" />
    <circle cx="7" cy="18.5" r="0.75" fill={color} stroke="none" />
    {/* Vent lines */}
    <line x1="10" y1="4" x2="17" y2="4" />
    <line x1="10" y1="6.5" x2="17" y2="6.5" />
    <line x1="10" y1="10.5" x2="17" y2="10.5" />
    <line x1="10" y1="13" x2="17" y2="13" />
    <line x1="10" y1="17.25" x2="17" y2="17.25" />
    <line x1="10" y1="19.75" x2="17" y2="19.75" />
  </svg>
);

export const LoadBalancerIcon: React.FC<IconProps> = ({
  size = 24,
  color = 'currentColor',
  className,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth={1.75}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    {/* Incoming arrow */}
    <line x1="3" y1="12" x2="9" y2="12" />
    <polyline points="6,9.5 3,12 6,14.5" />
    {/* Center split node */}
    <circle cx="11" cy="12" r="2" />
    {/* Outgoing paths */}
    <path d="M13 12 L17 5" />
    <path d="M13 12 L17 12" />
    <path d="M13 12 L17 19" />
    {/* Arrow heads */}
    <polyline points="15,4 17,5 15.5,6.5" />
    <polyline points="15,10 17,12 15,14" />
    <polyline points="15.5,17.5 17,19 15,20" />
    {/* Target nodes */}
    <circle cx="19.5" cy="5" r="1.5" />
    <circle cx="19.5" cy="12" r="1.5" />
    <circle cx="19.5" cy="19" r="1.5" />
  </svg>
);

export const ApiGatewayIcon: React.FC<IconProps> = ({
  size = 24,
  color = 'currentColor',
  className,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth={1.75}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    {/* Gateway shape - arch/door */}
    <path d="M6 21V7a6 6 0 0 1 12 0v14" />
    <line x1="4" y1="21" x2="20" y2="21" />
    {/* Keystone */}
    <line x1="6" y1="13" x2="18" y2="13" />
    {/* Incoming arrow left */}
    <line x1="1" y1="13" x2="6" y2="13" />
    <polyline points="3.5,11 1,13 3.5,15" />
    {/* Outgoing arrow right */}
    <line x1="18" y1="13" x2="23" y2="13" />
    <polyline points="20.5,11 23,13 20.5,15" />
  </svg>
);

export const ContainerIcon: React.FC<IconProps> = ({
  size = 24,
  color = 'currentColor',
  className,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth={1.75}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    {/* Outer container box */}
    <rect x="3" y="3" width="18" height="18" rx="2" />
    {/* Stacked container layers / grid cells (docker-like) */}
    {/* Horizontal dividers */}
    <line x1="3" y1="9" x2="21" y2="9" />
    <line x1="3" y1="15" x2="21" y2="15" />
    {/* Vertical dividers */}
    <line x1="9" y1="3" x2="9" y2="21" />
    <line x1="15" y1="3" x2="15" y2="21" />
  </svg>
);

export const ServerlessFunctionIcon: React.FC<IconProps> = ({
  size = 24,
  color = 'currentColor',
  className,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth={1.75}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    {/* Circle */}
    <circle cx="12" cy="12" r="10" />
    {/* Lambda symbol λ */}
    <text
      x="12"
      y="17"
      textAnchor="middle"
      fill={color}
      stroke="none"
      fontSize="14"
      fontFamily="serif"
      fontWeight="bold"
    >
      λ
    </text>
  </svg>
);

export const CdnIcon: React.FC<IconProps> = ({
  size = 24,
  color = 'currentColor',
  className,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth={1.75}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    {/* Globe */}
    <circle cx="12" cy="12" r="7" />
    {/* Globe lines */}
    <ellipse cx="12" cy="12" rx="3" ry="7" />
    <line x1="5" y1="12" x2="19" y2="12" />
    {/* Distributed edge nodes */}
    <circle cx="3" cy="4" r="1.5" fill={color} stroke={color} strokeWidth={1} />
    <circle cx="21" cy="4" r="1.5" fill={color} stroke={color} strokeWidth={1} />
    <circle cx="3" cy="20" r="1.5" fill={color} stroke={color} strokeWidth={1} />
    <circle cx="21" cy="20" r="1.5" fill={color} stroke={color} strokeWidth={1} />
    {/* Connection lines to nodes */}
    <line x1="4.2" y1="5.2" x2="7" y2="7.5" strokeWidth={1} />
    <line x1="19.8" y1="5.2" x2="17" y2="7.5" strokeWidth={1} />
    <line x1="4.2" y1="18.8" x2="7" y2="16.5" strokeWidth={1} />
    <line x1="19.8" y1="18.8" x2="17" y2="16.5" strokeWidth={1} />
  </svg>
);
