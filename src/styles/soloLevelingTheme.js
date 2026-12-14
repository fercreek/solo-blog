// Solo Leveling Theme - Inspired by the anime's dark and mystical aesthetic

export const soloLevelingTheme = {
  // Primary Colors - Dark purples and deep blues
  colors: {
    // Background colors
    primary: '#041d19', // Deep dark background
    secondary: '#042d21', // Slightly lighter dark
    tertiary: '#07382c', // Dark blue-purple
    
    // Accent colors — System cyan migration (purple token now points to cyan)
    accent: {
      purple: '#91d2a8', // (legacy name) → System cyan core
      gold: '#bdedac', // (legacy name) → cyan bright
      orange: '#65b594', // (legacy name) → cyan deep
      blue: '#bdedac', // cyan bright
      silver: '#B2BEC3', // Silver-gray (metal/weapons)
    },

    // Text colors
    text: {
      primary: '#fbfff8', // off-white (never pure white)
      secondary: '#c0d7ca', // light blue-white
      muted: '#c0d7ca', // muted blue-gray
      accent: '#bdedac', // cyan for highlights
    },

    // UI Elements
    border: {
      primary: '#385448', // dark blue-gray
      accent: '#91d2a8', // cyan
      glow: '#91d2a8', // cyan glow
    },

    // Status colors
    status: {
      success: '#34D399', // Green
      warning: '#bdedac', // Amber
      error: '#FC8181', // Red
      info: '#91d2a8', // Cyan
    },

    // Gradients
    gradients: {
      primary: 'linear-gradient(135deg, #041d19 0%, #042d21 50%, #07382c 100%)',
      secondary: 'linear-gradient(135deg, #042d21 0%, #07382c 50%, #041d19 100%)',
      purple: 'linear-gradient(135deg, #91d2a8 0%, #bdedac 100%)', // (legacy name) → cyan
      gold: 'linear-gradient(135deg, #bdedac 0%, #65b594 100%)',
      mana: 'linear-gradient(135deg, #bdedac 0%, #65b594 100%)',
      shadow: 'linear-gradient(180deg, rgba(145, 210, 168, 0.3) 0%, rgba(4, 45, 33, 0.8) 100%)',
    }
  },
  
  // Typography
  typography: {
    fontFamily: {
      primary: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      heading: "'Archivo', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      mono: "'JetBrains Mono', 'Fira Code', monospace",
    },
    fontSize: {
      xs: '0.75rem',
      sm: '0.875rem',
      base: '1rem',
      lg: '1.125rem',
      xl: '1.25rem',
      '2xl': '1.5rem',
      '3xl': '1.875rem',
      '4xl': '2.25rem',
      '5xl': '3rem',
    },
    fontWeight: {
      light: 300,
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
      extrabold: 800,
    },
  },
  
  // Spacing
  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
    '2xl': '3rem',
    '3xl': '4rem',
    '4xl': '6rem',
  },
  
  // Border radius
  borderRadius: {
    none: '0',
    sm: '0.125rem',
    md: '0.375rem',
    lg: '0.5rem',
    xl: '0.75rem',
    '2xl': '1rem',
    full: '9999px',
  },
  
  // Shadows
  shadows: {
    sm: '0 1px 2px 0 rgba(145, 210, 168, 0.05)',
    md: '0 4px 6px -1px rgba(145, 210, 168, 0.1), 0 2px 4px -1px rgba(145, 210, 168, 0.06)',
    lg: '0 10px 15px -3px rgba(145, 210, 168, 0.1), 0 4px 6px -2px rgba(145, 210, 168, 0.05)',
    xl: '0 20px 25px -5px rgba(145, 210, 168, 0.1), 0 10px 10px -5px rgba(145, 210, 168, 0.04)',
    glow: '0 0 20px rgba(145, 210, 168, 0.35), 0 0 40px rgba(145, 210, 168, 0.2)',
    purple: '0 0 30px rgba(145, 210, 168, 0.4)',
    gold: '0 0 30px rgba(145, 210, 168, 0.4)',
  },
  
  // Animations
  animations: {
    transition: {
      fast: '0.15s ease-in-out',
      normal: '0.3s ease-in-out',
      slow: '0.5s ease-in-out',
    },
    keyframes: {
      glow: `
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 20px rgba(145, 210, 168, 0.3); }
          50% { box-shadow: 0 0 30px rgba(145, 210, 168, 0.6), 0 0 40px rgba(189, 237, 172, 0.3); }
        }
      `,
      pulse: `
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
      `,
      float: `
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
      `,
    },
  },
  
  // Breakpoints
  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px',
  },
  
  // Z-index
  zIndex: {
    dropdown: 1000,
    sticky: 1020,
    fixed: 1030,
    modal: 1040,
    popover: 1050,
    tooltip: 1060,
  },
};

// Helper functions for styled-components
export const getColor = (path) => (props) => {
  const keys = path.split('.');
  let value = props.theme || soloLevelingTheme;
  
  for (const key of keys) {
    value = value[key];
    if (!value) return '#FFFFFF'; // fallback
  }
  
  return value;
};

export const getSpacing = (size) => (props) => {
  return (props.theme?.spacing || soloLevelingTheme.spacing)[size] || size;
};

export const getShadow = (type) => (props) => {
  return (props.theme?.shadows || soloLevelingTheme.shadows)[type] || 'none';
};

export default soloLevelingTheme;