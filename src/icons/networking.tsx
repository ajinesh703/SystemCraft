import React from 'react';
import { IconProps } from './types';

export const FirewallIcon: React.FC<IconProps> = ({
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
    {/* Brick wall */}
    <rect x="2" y="10" width="20" height="12" rx="1" />
    {/* Brick pattern - horizontal */}
    <line x1="2" y1="14" x2="22" y2="14" />
    <line x1="2" y1="18" x2="22" y2="18" />
    {/* Brick pattern - vertical (staggered) */}
    <line x1="7" y1="10" x2="7" y2="14" />
    <line x1="12" y1="10" x2="12" y2="14" />
    <line x1="17" y1="10" x2="17" y2="14" />
    <line x1="4.5" y1="14" x2="4.5" y2="18" />
    <line x1="9.5" y1="14" x2="9.5" y2="18" />
    <line x1="14.5" y1="14" x2="14.5" y2="18" />
    <line x1="19.5" y1="14" x2="19.5" y2="18" />
    <line x1="7" y1="18" x2="7" y2="22" />
    <line x1="12" y1="18" x2="12" y2="22" />
    <line x1="17" y1="18" x2="17" y2="22" />
    {/* Flame */}
    <path d="M12 2c0 0-3 3-3 5.5a3 3 0 0 0 6 0C15 5 12 2 12 2z" fill={color} fillOpacity={0.15} />
    <path d="M12 2c0 0-3 3-3 5.5a3 3 0 0 0 6 0C15 5 12 2 12 2z" />
  </svg>
);

export const DnsIcon: React.FC<IconProps> = ({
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
    <circle cx="12" cy="10" r="8" />
    <ellipse cx="12" cy="10" rx="3.5" ry="8" />
    <line x1="4" y1="10" x2="20" y2="10" />
    <path d="M4.8 6h14.4" />
    <path d="M4.8 14h14.4" />
    {/* DNS label */}
    <text
      x="12"
      y="22"
      textAnchor="middle"
      fill={color}
      stroke="none"
      fontSize="5"
      fontFamily="sans-serif"
      fontWeight="bold"
    >
      DNS
    </text>
  </svg>
);

export const VpnIcon: React.FC<IconProps> = ({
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
    {/* Shield */}
    <path d="M12 2L3 7v5c0 5.25 3.75 10.15 9 11 5.25-.85 9-5.75 9-11V7l-9-5z" />
    {/* Lock inside shield */}
    <rect x="9" y="12" width="6" height="5" rx="1" />
    <path d="M10 12V10a2 2 0 0 1 4 0v2" />
    {/* Lock keyhole */}
    <circle cx="12" cy="14.5" r="0.75" fill={color} stroke="none" />
  </svg>
);

export const RouterIcon: React.FC<IconProps> = ({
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
    {/* Router body */}
    <rect x="2" y="12" width="20" height="8" rx="2" />
    {/* LEDs */}
    <circle cx="6" cy="16" r="1" fill={color} stroke="none" />
    <circle cx="9.5" cy="16" r="1" fill={color} stroke="none" />
    <circle cx="13" cy="16" r="1" fill={color} stroke="none" />
    {/* Antennas */}
    <line x1="7" y1="12" x2="5" y2="5" />
    <line x1="17" y1="12" x2="19" y2="5" />
    {/* Antenna tips */}
    <circle cx="5" cy="4.5" r="1" />
    <circle cx="19" cy="4.5" r="1" />
    {/* Signal waves from left antenna */}
    <path d="M2.5 7a4 4 0 0 1 5 0" strokeWidth={1.25} />
    {/* Signal waves from right antenna */}
    <path d="M16.5 7a4 4 0 0 1 5 0" strokeWidth={1.25} />
  </svg>
);
