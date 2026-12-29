import React from 'react';
import { IconProps } from './types';

export const WebClientIcon: React.FC<IconProps> = ({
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
    {/* Browser window */}
    <rect x="2" y="3" width="20" height="18" rx="2" />
    {/* Title bar */}
    <line x1="2" y1="8" x2="22" y2="8" />
    {/* Browser dots */}
    <circle cx="5.5" cy="5.5" r="0.75" fill={color} stroke="none" />
    <circle cx="8.5" cy="5.5" r="0.75" fill={color} stroke="none" />
    <circle cx="11.5" cy="5.5" r="0.75" fill={color} stroke="none" />
    {/* Address bar */}
    <rect x="14" y="4.5" width="6" height="2" rx="0.75" strokeWidth={1} />
    {/* Content lines */}
    <line x1="5" y1="11" x2="14" y2="11" />
    <line x1="5" y1="14" x2="19" y2="14" />
    <line x1="5" y1="17" x2="11" y2="17" />
  </svg>
);

export const MobileClientIcon: React.FC<IconProps> = ({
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
    {/* Phone body */}
    <rect x="6" y="1" width="12" height="22" rx="3" />
    {/* Screen */}
    <rect x="8" y="5" width="8" height="13" rx="0.5" />
    {/* Speaker slit */}
    <line x1="10" y1="3" x2="14" y2="3" />
    {/* Home button */}
    <circle cx="12" cy="20.5" r="1" />
  </svg>
);

export const BrowserIcon: React.FC<IconProps> = ({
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
    <circle cx="12" cy="12" r="10" />
    <ellipse cx="12" cy="12" rx="4" ry="10" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <path d="M3.5 7h17" />
    <path d="M3.5 17h17" />
    {/* Compass needle */}
    <path d="M12 7l2 5-2 5-2-5z" fill={color} fillOpacity={0.3} />
  </svg>
);
