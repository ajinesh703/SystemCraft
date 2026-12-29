import React from 'react';
import { IconProps } from './types';

export const AuthServiceIcon: React.FC<IconProps> = ({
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
    {/* Checkmark */}
    <polyline points="8,12.5 11,15.5 16,10" strokeWidth={2} />
  </svg>
);

export const OAuthProviderIcon: React.FC<IconProps> = ({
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
    {/* Key */}
    <circle cx="8" cy="15" r="4" />
    <circle cx="8" cy="15" r="1.5" />
    <line x1="11" y1="12" x2="20" y2="3" />
    <line x1="17" y1="6" x2="20" y2="3" />
    <line x1="17" y1="3" x2="20" y2="6" />
    {/* Small shield */}
    <path d="M16 10l-3 1.5v2.5c0 2 1.2 3.5 3 4 1.8-.5 3-2 3-4V11.5L16 10z" strokeWidth={1.5} />
  </svg>
);

export const EncryptionIcon: React.FC<IconProps> = ({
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
    {/* Lock body */}
    <rect x="5" y="11" width="14" height="10" rx="2" />
    {/* Lock shackle */}
    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    {/* Keyhole */}
    <circle cx="12" cy="15.5" r="1.5" />
    <line x1="12" y1="17" x2="12" y2="18.5" />
  </svg>
);
