export const theme = {
  colors: {
    text: {
      primary: '#1a1a2e',
      secondary: '#4b5563',
      muted: '#6b7280',
      status: '#374151',
    },
    background: {
      page: 'linear-gradient(180deg, #f8fafc 0%, #eef2ff 100%)',
      surface: '#ffffff',
      subtle: '#f9fafb',
      skeleton: '#e5e7eb',
      skeletonShine: '#f3f4f6',
      image: '#f3f4f6',
    },
    border: {
      default: '#e5e7eb',
      input: '#d1d5db',
      dashed: '#d1d5db',
    },
    brand: {
      primary: '#4f46e5',
    },
    error: {
      text: '#991b1b',
      background: '#fef2f2',
      border: '#fecaca',
    },
    shadow: {
      card: '0 1px 3px rgba(0, 0, 0, 0.08)',
      cardHover: '0 8px 24px rgba(0, 0, 0, 0.12)',
      selectedThumb: '0 4px 12px rgba(79, 70, 229, 0.25)',
    },
  },
  fonts: {
    body: "'Segoe UI', system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
  },
  fontSizes: {
    xs: '0.875rem',
    sm: '0.95rem',
    md: '1rem',
    lg: '1.05rem',
    xl: '1.5rem',
    heading: 'clamp(1.75rem, 4vw, 2.5rem)',
  },
  fontWeights: {
    medium: 500,
    semibold: 600,
    bold: 700,
  },
  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '0.75rem',
    lg: '1rem',
    xl: '1.5rem',
    '2xl': '2rem',
    '3xl': '3rem',
  },
  radii: {
    sm: '0.25rem',
    md: '0.5rem',
    lg: '0.75rem',
  },
  layout: {
    maxWidth: '72rem',
    gridMinColumn: '16rem',
    searchMaxWidth: '28rem',
    splitRailTablet: '14rem',
    splitRailDesktop: '20rem',
    closeButtonSize: '2.75rem',
  },
  focus: {
    ringWidth: '3px',
    ringOffset: '2px',
  },
  breakpoints: {
    tablet: '768px',
    desktop: '1024px',
  },
  zIndex: {
    closeButton: 1,
  },
} as const

export type AppTheme = typeof theme
