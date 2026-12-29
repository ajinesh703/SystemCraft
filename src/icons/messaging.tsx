import React from 'react';
import { IconProps } from './types';

export const MessageQueueIcon: React.FC<IconProps> = ({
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
    {/* Pipe / queue container */}
    <rect x="2" y="7" width="20" height="10" rx="5" />
    {/* Queue items */}
    <rect x="5" y="9.5" width="3" height="5" rx="0.75" fill={color} fillOpacity={0.2} />
    <rect x="10" y="9.5" width="3" height="5" rx="0.75" fill={color} fillOpacity={0.2} />
    <rect x="15" y="9.5" width="3" height="5" rx="0.75" fill={color} fillOpacity={0.2} />
    {/* Direction arrow */}
    <line x1="6.5" y1="20" x2="17.5" y2="20" />
    <polyline points="15,18.5 17.5,20 15,21.5" />
  </svg>
);

export const PubSubIcon: React.FC<IconProps> = ({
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
    {/* Central hub */}
    <circle cx="12" cy="12" r="3" />
    {/* Radiating connections */}
    <line x1="12" y1="9" x2="12" y2="3" />
    <line x1="14.6" y1="10.5" x2="19.5" y2="5.5" />
    <line x1="15" y1="12" x2="21" y2="12" />
    <line x1="14.6" y1="13.5" x2="19.5" y2="18.5" />
    <line x1="12" y1="15" x2="12" y2="21" />
    <line x1="9.4" y1="13.5" x2="4.5" y2="18.5" />
    <line x1="9" y1="12" x2="3" y2="12" />
    <line x1="9.4" y1="10.5" x2="4.5" y2="5.5" />
    {/* Endpoint nodes */}
    <circle cx="12" cy="2.5" r="1.25" fill={color} stroke="none" />
    <circle cx="19.7" cy="4.3" r="1.25" fill={color} stroke="none" />
    <circle cx="21.5" cy="12" r="1.25" fill={color} stroke="none" />
    <circle cx="19.7" cy="19.7" r="1.25" fill={color} stroke="none" />
    <circle cx="12" cy="21.5" r="1.25" fill={color} stroke="none" />
    <circle cx="4.3" cy="19.7" r="1.25" fill={color} stroke="none" />
    <circle cx="2.5" cy="12" r="1.25" fill={color} stroke="none" />
    <circle cx="4.3" cy="4.3" r="1.25" fill={color} stroke="none" />
  </svg>
);

export const WebhookIcon: React.FC<IconProps> = ({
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
    {/* Hook shape with arrow */}
    <path d="M4 12a5 5 0 0 1 5-5h2" />
    <path d="M9 7a5 5 0 0 1 0 10" />
    {/* Arrow extending from hook */}
    <line x1="13" y1="12" x2="21" y2="12" />
    <polyline points="18,9.5 21,12 18,14.5" />
    {/* Dot at the start */}
    <circle cx="4" cy="12" r="1.5" fill={color} stroke="none" />
  </svg>
);
