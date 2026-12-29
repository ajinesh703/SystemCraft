import React from 'react';
import { IconProps } from './types';

export const SqlDatabaseIcon: React.FC<IconProps> = ({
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
    {/* Classic cylinder database */}
    <ellipse cx="12" cy="5" rx="8" ry="3" />
    <path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
    <ellipse cx="12" cy="19" rx="8" ry="3" strokeOpacity={0} />
    {/* Middle ring */}
    <path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
  </svg>
);

export const NoSqlDatabaseIcon: React.FC<IconProps> = ({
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
    {/* Cylinder */}
    <ellipse cx="12" cy="5" rx="8" ry="3" />
    <path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
    {/* Document icon inside */}
    <path d="M10 10h5l-1.5 2H10z" fill={color} stroke="none" />
    <rect x="9.5" y="11" width="5" height="6" rx="0.5" />
    <line x1="11" y1="13.5" x2="13.5" y2="13.5" />
    <line x1="11" y1="15.5" x2="13.5" y2="15.5" />
  </svg>
);

export const CacheIcon: React.FC<IconProps> = ({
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
    {/* Cylinder */}
    <ellipse cx="12" cy="5" rx="8" ry="3" />
    <path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
    {/* Lightning bolt inside */}
    <path
      d="M13 9l-2 4h3l-2 4"
      strokeWidth={2}
    />
  </svg>
);

export const ObjectStorageIcon: React.FC<IconProps> = ({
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
    {/* Bucket / container shape */}
    <path d="M5 4h14l-2 17H7L5 4z" />
    {/* Bucket rim */}
    <path d="M4 4h16" strokeWidth={2} />
    {/* Handle */}
    <path d="M8 4c0-2 2.5-3 4-3s4 1 4 3" />
    {/* Object dots inside */}
    <circle cx="10" cy="12" r="1" fill={color} stroke="none" />
    <circle cx="14" cy="10" r="1" fill={color} stroke="none" />
    <circle cx="12" cy="15" r="1" fill={color} stroke="none" />
  </svg>
);

export const DataWarehouseIcon: React.FC<IconProps> = ({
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
    {/* Large cylinder */}
    <ellipse cx="12" cy="4" rx="9" ry="3" />
    <path d="M3 4v16c0 1.66 4 3 9 3s9-1.34 9-3V4" />
    {/* Multiple layer rings */}
    <path d="M3 8.5c0 1.66 4 3 9 3s9-1.34 9-3" />
    <path d="M3 13c0 1.66 4 3 9 3s9-1.34 9-3" />
    <path d="M3 17.5c0 1.66 4 3 9 3s9-1.34 9-3" />
  </svg>
);
