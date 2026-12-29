import React from 'react';
import { IconProps } from './types';

export const UserIcon: React.FC<IconProps> = ({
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
    {/* Head */}
    <circle cx="12" cy="7.5" r="4" />
    {/* Body / shoulders */}
    <path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1" />
  </svg>
);

export const ExternalServiceIcon: React.FC<IconProps> = ({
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
    {/* Cloud */}
    <path d="M6 19a4.5 4.5 0 0 1-.5-8.97A7 7 0 0 1 18.5 10 4 4 0 0 1 19 18H6z" />
    {/* Outgoing arrow */}
    <line x1="12" y1="14" x2="12" y2="22" />
    <polyline points="9,19.5 12,22 15,19.5" />
  </svg>
);

export const MicroserviceIcon: React.FC<IconProps> = ({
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
    {/* Hexagon */}
    <path d="M12 2l8.66 5v10L12 22l-8.66-5V7L12 2z" />
    {/* Inner connector dots */}
    <circle cx="12" cy="9" r="1.25" fill={color} stroke="none" />
    <circle cx="8.5" cy="14" r="1.25" fill={color} stroke="none" />
    <circle cx="15.5" cy="14" r="1.25" fill={color} stroke="none" />
    {/* Connecting lines */}
    <line x1="12" y1="10.25" x2="8.5" y2="12.75" strokeWidth={1.25} />
    <line x1="12" y1="10.25" x2="15.5" y2="12.75" strokeWidth={1.25} />
    <line x1="8.5" y1="14" x2="15.5" y2="14" strokeWidth={1.25} />
  </svg>
);

export const CloudBoundaryIcon: React.FC<IconProps> = ({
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
    {/* Large cloud outline */}
    <path d="M6.5 19a5 5 0 0 1-.42-9.97 8 8 0 0 1 14.02.5A4.5 4.5 0 0 1 19.5 19h-13z" />
  </svg>
);
