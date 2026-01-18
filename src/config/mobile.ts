export const MOBILE_CONFIG = {
  GRID_GAP: 24,
  ICON_SIZE: 52,
  DOCK_HEIGHT: 76,
  SAFE_AREA_TOP: 44,
  SAFE_AREA_BOTTOM: 34,
  ANIMATION_DURATION: 0.3,
  SWIPE_THRESHOLD: 50,
};

export const MOBILE_DOCK_APPS = [
  { id: 'about', label: 'About', icon: '/about.ico' },
  { id: 'resume', label: 'Resume', icon: '/pdf.ico' },
  { id: 'skills', label: 'Skills', icon: '/settings.png' },
  { id: 'projects', label: 'Projects', icon: '/lovable-uploads/9859c055-06d2-4bb2-941b-8394087f1d3b.png' }
];

export const MOBILE_APPS = [
  // Page 0
  { id: 'certs', label: 'Certs', icon: '/random/ogWIDEJmWxA8SVRZpEe7gk35FcM.png', page: 0, position: 0 },
  { id: 'education', label: 'Education', icon: '/random/CwKoPLck9kD8CifRkrpug3socM.png', page: 0, position: 1 },
  // Center is text
  { id: 'socials', label: 'Socials', icon: '/socials.png', page: 0, position: 2 },
  { id: 'spotify', label: 'Spotify', icon: '/spot.ico', page: 0, position: 3 },
  
  // Page 1 - Widgets & Others
  { id: 'news', label: 'News', icon: '/certs.png', page: 1, position: 0, isWidget: true },
  { id: 'anime', label: 'Quotes', icon: '/random/mjYHu1WKSujuvzAuskfVJSx2w.png', page: 1, position: 1, isWidget: true },
  { id: 'notes', label: 'Notes', icon: '/edu.png', page: 1, position: 2, isWidget: true },
];
