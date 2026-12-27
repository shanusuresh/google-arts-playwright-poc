import type { NavigationMode } from './navigation';

export function getNavigationMode(
  isMobile: boolean,
  projectName: string
): NavigationMode {

  // BrowserStack mobile execution
  if (projectName.includes('browserstack-mobile')) {
    return 'mobile';
  }

  // Local Playwright mobile emulation
  if (isMobile) {
    return 'mobile';
  }

  // Desktop execution
  return 'desktop';
}