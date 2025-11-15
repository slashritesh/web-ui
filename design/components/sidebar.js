/**
 * Reusable Sidebar Component
 * Supports multiple variants: full-featured, standard, and minimal
 */

const SidebarComponent = {
  /**
   * Create a sidebar with specified configuration
   * @param {Object} config - Sidebar configuration
   * @param {string} config.variant - 'full' | 'standard' | 'minimal'
   * @param {string} config.activePage - Current active page
   * @param {Object} config.user - User profile data (for 'full' variant)
   * @param {boolean} config.showSearch - Show search bar (for 'full' variant)
   * @param {boolean} config.collapsible - Enable collapse functionality
   * @param {Array} config.navItems - Navigation items array
   * @returns {string} HTML string for sidebar
   */
  create(config = {}) {
    const {
      variant = 'standard',
      activePage = '',
      user = null,
      showSearch = false,
      collapsible = true,
      navItems = []
    } = config;

    const sidebarId = collapsible ? 'id="sidebar"' : '';

    return `
      <aside class="sidebar" ${sidebarId}>
        ${this.renderHeader(variant, user, showSearch, collapsible)}
        ${this.renderNav(navItems, activePage)}
      </aside>
    `;
  },

  /**
   * Render sidebar header based on variant
   */
  renderHeader(variant, user, showSearch, collapsible) {
    if (variant === 'full') {
      return `
        <div class="sidebar-header">
          ${this.renderUserProfile(user, collapsible)}
          ${showSearch ? this.renderSearchBar() : ''}
        </div>
      `;
    } else if (variant === 'standard') {
      return `
        <div class="sidebar-header">
          ${this.renderLogo()}
          ${collapsible ? this.renderToggleButton() : ''}
        </div>
      `;
    } else { // minimal
      return `
        <div class="sidebar-header">
          ${this.renderLogo()}
        </div>
      `;
    }
  },

  /**
   * Render user profile section (for dashboard)
   */
  renderUserProfile(user, showToggle) {
    if (!user) return '';

    const { avatar = '⚕️', name = 'Doctor', email = 'doctor@clinic.com' } = user;

    return `
      <div class="sidebar-user-profile">
        <div class="sidebar-user-avatar">${avatar}</div>
        <div class="sidebar-user-info">
          <div class="sidebar-user-name">${name}</div>
          <div class="sidebar-user-email">${email}</div>
        </div>
        ${showToggle ? `
          <button class="sidebar-user-toggle" onclick="toggleSidebar()">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="1"/>
              <circle cx="12" cy="5" r="1"/>
              <circle cx="12" cy="19" r="1"/>
            </svg>
          </button>
        ` : ''}
      </div>
    `;
  },

  /**
   * Render search bar
   */
  renderSearchBar() {
    return `
      <div class="sidebar-search">
        <svg class="sidebar-search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="11" cy="11" r="8"/>
          <path d="m21 21-4.35-4.35"/>
        </svg>
        <input type="text" class="sidebar-search-input" placeholder="Search" />
        <span class="sidebar-search-shortcut">/</span>
      </div>
    `;
  },

  /**
   * Render logo section
   */
  renderLogo() {
    return `
      <div class="sidebar-logo">
        <div class="sidebar-logo-icon">⚕️</div>
        <span class="sidebar-logo-text">DocGrowth</span>
      </div>
    `;
  },

  /**
   * Render toggle button
   */
  renderToggleButton() {
    return `
      <button class="sidebar-toggle" id="sidebarToggle" onclick="toggleSidebar()">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="15 18 9 12 15 6"></polyline>
        </svg>
      </button>
    `;
  },

  /**
   * Render navigation items
   */
  renderNav(navItems, activePage) {
    const items = navItems.map(item => {
      const isActive = item.id === activePage ? 'active' : '';
      return `
        <a href="${item.href}" class="sidebar-nav-item ${isActive}">
          ${item.icon}
          <span class="sidebar-nav-text">${item.label}</span>
          <span class="tooltip">${item.label}</span>
        </a>
      `;
    }).join('');

    return `
      <nav class="sidebar-nav">
        ${items}
      </nav>
    `;
  }
};

/**
 * Initialize sidebar on page load
 * @param {Object} config - Sidebar configuration
 */
function initSidebar(config) {
  const sidebarContainer = document.getElementById('sidebar-container');
  if (sidebarContainer) {
    sidebarContainer.innerHTML = SidebarComponent.create(config);
  }
}

/**
 * Toggle sidebar collapse state
 */
function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  if (!sidebar) return;

  sidebar.classList.toggle('collapsed');

  // Save state to localStorage
  const isCollapsed = sidebar.classList.contains('collapsed');
  localStorage.setItem('sidebarCollapsed', isCollapsed);
}

/**
 * Restore sidebar state from localStorage
 */
function restoreSidebarState() {
  const sidebar = document.getElementById('sidebar');
  if (!sidebar) return;

  const isCollapsed = localStorage.getItem('sidebarCollapsed') === 'true';
  if (isCollapsed) {
    sidebar.classList.add('collapsed');
  }
}

/**
 * Initialize search functionality
 */
function initSidebarSearch() {
  const searchInput = document.querySelector('.sidebar-search-input');
  if (!searchInput) return;

  // Keyboard shortcut: Press '/' to focus search
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement !== searchInput) {
      e.preventDefault();
      searchInput.focus();
    }
  });

  // Search functionality
  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    // Implement your search logic here
    console.log('Search query:', query);
  });
}

/**
 * Render navigation items into the sidebar
 * @param {string} activePage - The ID of the currently active page
 */
function renderSidebarNav(activePage = '') {
  const navContainer = document.getElementById('sidebar-nav');
  if (!navContainer) return;

  const navItems = getNavItems();
  const navHTML = navItems.map(item => {
    const isActive = item.id === activePage ? 'active' : '';
    return `
      <a href="${item.href}" class="sidebar-nav-item ${isActive}">
        ${item.icon}
        <span class="sidebar-nav-text">${item.label}</span>
        <span class="tooltip">${item.label}</span>
      </a>
    `;
  }).join('');

  navContainer.innerHTML = navHTML;
}

// Auto-restore sidebar state on page load
document.addEventListener('DOMContentLoaded', function() {
  restoreSidebarState();
  initSidebarSearch();
});
