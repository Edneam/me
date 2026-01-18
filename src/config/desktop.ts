/**
 * Desktop configuration constants
 * Centralizes all magic numbers and layout constants for the desktop interface
 */

export const DESKTOP_CONFIG = {
  // Dock configuration
  dock: {
    magnification: 60,        // Max magnification percentage
    radius: 100,              // Radius of the magnification effect in pixels
    height: 100,              // Dock height for layout calculations
    iconSize: {
      width: 48,              // Base icon width in pixels
      height: 48,             // Base icon height in pixels
    },
    position: {
      bottom: 16,             // Distance from bottom of screen (4 * 0.25rem)
    },
  },

  // Sticky Note configuration
  stickyNote: {
    width: 320,
    height: 240,
    padding: {
      x: 40,
      y: 50,                  // Below TopBar
    },
  },

  // Desktop Icon configuration
  desktopIcon: {
    size: {
      width: 100,
      height: 110,
    },
    grid: {
      startX: 40,
      startY: 520,
      spacingX: 120,
      spacingY: 120,
      iconsPerRow: 4,
    },
  },

  // Window configuration
  window: {
    minWidth: 420,
    minHeight: 280,
    defaultSize: {
      width: 700,
      height: 460,
    },
    spotify: {
      width: 500,
      height: 300,
    },
  },

  // Layout constants
  layout: {
    topBarHeight: 40,
    centralText: {
      width: 600,
      height: 250,
    },
  },

  // Interactive Text configuration
  interactiveText: {
    affectRadius: 150,
    maxWeight: 900,
    minWeight: 300,
    liftAmount: 15,
    colors: {
      foreground: { h: 210, s: 40, l: 96 },
      accent: { h: 210, s: 15, l: 75 },
    },
  },

  // Particle Background configuration
  particleBackground: {
    count: 60,
    maxDPR: 2,
    velocity: {
      min: -0.5,
      max: 0.5,
      multiplier: 0.2,
    },
    radius: {
      min: 0.7,
      max: 2.5,
    },
  },

  // News Widget configuration
  newsWidget: {
    batchSize: 5,              // Number of stories to fetch per batch
    totalStories: 30,          // Total stories to fetch
    displayCount: 20,          // Number of stories to display
    position: {
      top: 290,
      right: 48,                // 12 * 0.25rem
    },
    size: {
      width: 350,
      height: 500,
    },
  },

  // Anime Quotes Widget configuration
  animeQuotesWidget: {
    position: {
      top: 60,
      right: 80,                // 20 * 0.25rem
    },
    size: {
      width: 350,
      height: 125,
    },
  },

  // Performance settings
  performance: {
    throttleFPS: 60,           // Target FPS for throttled operations
    throttleInterval: 16,      // ~60fps in milliseconds (1000/60)
  },

  // Collision detection
  collision: {
    padding: 15,               // Padding between elements for collision detection
    maxAttempts: 100,          // Max attempts to find non-colliding position
  },
} as const;

// Type exports for better TypeScript support
export type DesktopConfig = typeof DESKTOP_CONFIG;
export type DockConfig = typeof DESKTOP_CONFIG.dock;
export type WindowConfig = typeof DESKTOP_CONFIG.window;
export type LayoutConfig = typeof DESKTOP_CONFIG.layout;
