/**
 * Shared Navigation Items Configuration
 * Used across all pages for consistent navigation
 */

const NAV_ITEMS = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    href: 'dashboard.html',
    icon: `<svg class="sidebar-nav-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <rect x="3" y="3" width="7" height="7"/>
      <rect x="14" y="3" width="7" height="7"/>
      <rect x="14" y="14" width="7" height="7"/>
      <rect x="3" y="14" width="7" height="7"/>
    </svg>`
  },
  {
    id: 'leads',
    label: 'Leads',
    href: 'leads.html',
    icon: `<svg class="sidebar-nav-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
      <circle cx="9" cy="7" r="4"/>
      <path d="M22 21v-2a4 4 0 0 0-3-3.87"/>
      <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>`
  },
  {
    id: 'appointments',
    label: 'Appointments',
    href: 'appointments.html',
    icon: `<svg class="sidebar-nav-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
      <line x1="16" y1="2" x2="16" y2="6"/>
      <line x1="8" y1="2" x2="8" y2="6"/>
      <line x1="3" y1="10" x2="21" y2="10"/>
    </svg>`
  },
  {
    id: 'seo',
    label: 'SEO Hub',
    href: 'seo.html',
    icon: `<svg class="sidebar-nav-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <circle cx="11" cy="11" r="8"/>
      <path d="m21 21-4.35-4.35"/>
      <path d="M11 8v6"/>
      <path d="M8 11h6"/>
    </svg>`
  },
  {
    id: 'gmb',
    label: 'Google Business',
    href: 'gmb.html',
    icon: `<svg class="sidebar-nav-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
      <circle cx="12" cy="10" r="3"/>
    </svg>`
  },
  {
    id: 'content',
    label: 'Content Library',
    href: 'content.html',
    icon: `<svg class="sidebar-nav-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
    </svg>`
  },
  {
    id: 'settings',
    label: 'Settings',
    href: 'settings.html',
    icon: `<svg class="sidebar-nav-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <circle cx="12" cy="12" r="3"/>
      <path d="M12 1v6m0 6v6m9-9h-6m-6 0H3m15.364 6.364l-4.243-4.243m-6.364 0L3.636 7.636m12.728 12.728l-4.243-4.243m-6.364 0L3.636 19.364"/>
    </svg>`
  }
];

/**
 * Get navigation items
 * @returns {Array} Navigation items array
 */
function getNavItems() {
  return NAV_ITEMS;
}

/**
 * Get a specific navigation item by ID
 * @param {string} id - Navigation item ID
 * @returns {Object|null} Navigation item or null if not found
 */
function getNavItem(id) {
  return NAV_ITEMS.find(item => item.id === id) || null;
}
