import type { ReactNode } from 'react';
import type { SocialLink } from '../types/portfolio';

export function SkillIcon({ id }: { id: string }): ReactNode {
  const props = {
    width: 22,
    height: 22,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };

  switch (id) {
    case 'php':
      return (
        <svg {...props}>
          <ellipse cx="12" cy="12" rx="10" ry="6" />
          <path d="M6.5 14V10h1.8a1.2 1.2 0 0 1 0 2.4H6.5" />
          <path d="M11 10v4" />
          <path d="M13.2 10v4" />
          <path d="M11 12h2.2" />
          <path d="M15.8 14V10h1.8a1.2 1.2 0 0 1 0 2.4h-1.8" />
        </svg>
      );
    case 'laravel':
      return (
        <svg {...props}>
          <path d="M4 7.5 8 5l4 2.5v5L8 15l-4-2.5z" />
          <path d="M12 12.5 16 10l4 2.5v5L16 20l-4-2.5z" />
          <path d="M8 15v4.5l4 2.5" />
        </svg>
      );
    case 'python':
      return (
        <svg {...props}>
          <path d="M12 3c-3 0-4 1.2-4 3.5V9h5v1H6.5C4.5 10 3 11.4 3 13.8S4.5 17 6.5 17H8v-2.2C8 13.1 9.3 12 11 12h4.2c1.5 0 2.8-1 2.8-2.6V6.5C18 4.2 15.5 3 12 3Z" />
          <path d="M12 21c3 0 4-1.2 4-3.5V15h-5v-1h6.5c2 0 3.5-1.4 3.5-3.8S19.5 7 17.5 7H16v2.2c0 1.7-1.3 2.8-3 2.8H8.8C7.3 12 6 13 6 14.6v2.9C6 19.8 8.5 21 12 21Z" />
        </svg>
      );
    case 'nodejs':
      return (
        <svg {...props}>
          <path d="M12 2 3 7v10l9 5 9-5V7l-9-5Z" />
          <path d="M9.5 15V9l5 6V9" />
        </svg>
      );
    case 'vue':
      return (
        <svg {...props}>
          <path d="M2 4h4l6 10 6-10h4L12 21 2 4Z" />
          <path d="M6 4h3.5L12 8.5 14.5 4H18" />
        </svg>
      );
    case 'react':
      return (
        <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
          <circle cx="12" cy="12" r="2" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'typescript':
      return (
        <svg {...props}>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M7.5 10h5" />
          <path d="M10 10v7" />
          <path d="M17 11.2c-.4-.7-1.1-1.2-2-1.2-1.1 0-1.9.6-1.9 1.5 0 1 .9 1.4 2 1.7 1.2.3 2.1.8 2.1 2 0 1.1-.9 1.8-2.2 1.8-1.1 0-1.9-.5-2.4-1.3" />
        </svg>
      );
    case 'javascript':
      return (
        <svg {...props}>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M11 10v5a2 2 0 0 1-2 2c-.8 0-1.4-.4-1.8-1" />
          <path d="M17 11.2c-.4-.7-1.1-1.2-2-1.2-1.1 0-1.9.6-1.9 1.5 0 1 .9 1.4 2 1.7 1.2.3 2.1.8 2.1 2 0 1.1-.9 1.8-2.2 1.8-1.1 0-1.9-.5-2.4-1.3" />
        </svg>
      );
    case 'tailwind':
      return (
        <svg {...props}>
          <path d="M6.5 10c1-2.5 2.7-3.5 5-3.5 3.3 0 3.7 2.5 5.4 2.9 1.2.3 2.2-.1 3.1-1.2-1 2.5-2.7 3.5-5 3.5-3.3 0-3.7-2.5-5.4-2.9-1.2-.3-2.2.1-3.1 1.2Z" />
          <path d="M3.5 16c1-2.5 2.7-3.5 5-3.5 3.3 0 3.7 2.5 5.4 2.9 1.2.3 2.2-.1 3.1-1.2-1 2.5-2.7 3.5-5 3.5-3.3 0-3.7-2.5-5.4-2.9-1.2-.3-2.2.1-3.1 1.2Z" />
        </svg>
      );
    case 'htmlcss':
      return (
        <svg {...props}>
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
          <line x1="14" y1="4" x2="10" y2="20" />
        </svg>
      );
    case 'postgresql':
      return (
        <svg {...props}>
          <ellipse cx="12" cy="5" rx="8" ry="3" />
          <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5" />
          <path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
        </svg>
      );
    case 'mysql':
      return (
        <svg {...props}>
          <ellipse cx="12" cy="6" rx="7" ry="2.5" />
          <path d="M5 6v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V6" />
          <path d="M5 12v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-6" />
        </svg>
      );
    case 'docker':
      return (
        <svg {...props}>
          <path d="M2 13h17c1.6 0 2.8-.6 3.5-1.8-.9-.7-2-.8-2.9-.4-.2-1.1-.9-1.9-1.8-2.4-.7.9-.9 2-.5 3.1" />
          <path d="M3 13c.2 4.2 3.4 7 8 7 4.7 0 8.5-2.8 9.7-7" />
          <rect x="5" y="9" width="3" height="3" />
          <rect x="9" y="9" width="3" height="3" />
          <rect x="13" y="9" width="3" height="3" />
          <rect x="9" y="5" width="3" height="3" />
        </svg>
      );
    case 'git':
      return (
        <svg {...props}>
          <circle cx="18" cy="18" r="3" />
          <circle cx="6" cy="6" r="3" />
          <path d="M13 6h3a2 2 0 0 1 2 2v7" />
          <line x1="6" y1="9" x2="6" y2="21" />
        </svg>
      );
    case 'actions':
      return (
        <svg {...props}>
          <path d="M12 2v4" />
          <path d="M12 18v4" />
          <path d="m4.93 4.93 2.83 2.83" />
          <path d="m16.24 16.24 2.83 2.83" />
          <path d="M2 12h4" />
          <path d="M18 12h4" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <polyline points="4 17 10 11 4 5" />
          <line x1="12" y1="19" x2="20" y2="19" />
        </svg>
      );
  }
}

export function GitHubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

export function SocialIcon({ id }: { id: SocialLink['id'] }) {
  switch (id) {
    case 'linkedin':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      );
    case 'github':
      return <GitHubIcon size={18} />;
    case 'instagram':
      return (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case 'email':
      return (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect width="20" height="16" x="2" y="4" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      );
  }
}
