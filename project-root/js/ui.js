/* ==========================================================================
   ArchStudio — Shared UI Shell, Guards, Modals, Toasts & Status Helpers
   ========================================================================== */

window.ArchUI = (function () {
  const THEME_KEY = 'archstudio_theme_v1';

  const MOON_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
  const SUN_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`;

  function getTheme() {
    try { return localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light'; }
    catch (e) { return 'light'; }
  }

  function applyTheme(theme) {
    const t = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
    try { localStorage.setItem(THEME_KEY, t); } catch (e) {}
    document.querySelectorAll('.theme-toggle').forEach(btn => {
      btn.innerHTML = t === 'dark' ? SUN_SVG : MOON_SVG;
      btn.title = t === 'dark' ? 'Light mode' : 'Dark mode';
      btn.setAttribute('aria-label', btn.title);
    });
  }

  function toggleTheme() {
    applyTheme(getTheme() === 'dark' ? 'light' : 'dark');
  }

  function getLang() {
    return (window.ArchI18n && window.ArchI18n.getLang()) || 'vi';
  }

  function controlsHtml() {
    const lang = getLang();
    const isDark = getTheme() === 'dark';
    return `
      <button type="button" class="lang-toggle" onclick="ArchI18n && ArchI18n.toggleLang()" title="Switch language (VI / EN)" aria-label="Switch language">
        <span class="${lang === 'vi' ? 'lang-active' : ''}">VI</span><span style="opacity:.45">/</span><span class="${lang === 'en' ? 'lang-active' : ''}">EN</span>
      </button>
      <button type="button" class="theme-toggle" onclick="ArchUI.toggleTheme()" title="${isDark ? 'Light mode' : 'Dark mode'}" aria-label="Toggle dark mode">
        ${isDark ? SUN_SVG : MOON_SVG}
      </button>
    `;
  }

  // Apply theme immediately on load
  applyTheme(getTheme());

  const ROLE_LABELS = {
    visitor: 'Khách',
    student: 'Sinh viên',
    teacher: 'Giảng viên',
    admin: 'Quản trị viên'
  };

  const ICON_BASE = '../assets/icons/';

  function icon(name, extraClass = '') {
    return `<img src="${ICON_BASE}${name}.svg" alt="" aria-hidden="true" class="ui-icon ${extraClass}">`;
  }

  const NAV_BY_ROLE = {
    student: [
      { section: 'Học tập & Thiết kế' },
      { href: 'student-dashboard.html', icon: 'layout-dashboard', label: 'Bảng điều khiển' },
      { href: 'student-lesson-view.html', icon: 'book-open', label: 'Bài giảng nguyên lý' },
      { href: 'student-project-gallery.html', icon: 'images', label: 'Gallery công trình' },
      { href: 'student-concept-studio.html', icon: 'pencil-ruler', label: 'Concept Studio' },
      { href: 'student-assignment-do.html', icon: 'clipboard-check', label: 'Bài tập & Đồ án' },
      { section: 'Tham khảo' },
      { href: 'visitor-material-library.html', icon: 'layers', label: 'Thư viện vật liệu' }
    ],
    teacher: [
      { section: 'Giảng dạy' },
      { href: 'teacher-dashboard.html', icon: 'layout-dashboard', label: 'Tổng quan lớp' },
      { href: 'teacher-lesson-manage.html', icon: 'book-open', label: 'Quản lý bài giảng' },
      { href: 'teacher-project-manage.html', icon: 'images', label: 'Quản lý công trình' },
      { href: 'teacher-assignment-build.html', icon: 'pencil-ruler', label: 'Tạo bài tập thiết kế' },
      { href: 'teacher-review.html', icon: 'clipboard-check', label: 'Chấm & phản hồi' }
    ],
    admin: [
      { section: 'Quản trị hệ thống' },
      { href: 'admin-dashboard.html', icon: 'layout-dashboard', label: 'Thống kê tổng quan' },
      { href: 'admin-user-management.html', icon: 'circle-user', label: 'Quản lý người dùng' },
      { href: 'admin-material-management.html', icon: 'layers', label: 'Duyệt thư viện vật liệu' },
      { section: 'Xem nhanh' },
      { href: 'visitor-project-gallery.html', icon: 'images', label: 'Gallery công khai' }
    ]
  };

  function currentPage() {
    const p = location.pathname.split('/').pop();
    return p || 'index.html';
  }

  function initials(name) {
    if (!name) return 'AS';
    const parts = name.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function statusBadge(status) {
    const map = {
      active:    ['badge-success', 'Hoạt động'],
      inactive:  ['badge-neutral', 'Vô hiệu hóa'],
      approved:  ['badge-success', 'Đã duyệt'],
      published: ['badge-success', 'Đã xuất bản'],
      completed: ['badge-success', 'Hoàn thành'],
      open:      ['badge-info',    'Đang mở'],
      pending:   ['badge-warning', 'Đang chờ'],
      draft:     ['badge-neutral', 'Bản nháp'],
      rejected:  ['badge-danger',  'Bị từ chối'],
      closed:    ['badge-neutral', 'Đã đóng'],
      archived:  ['badge-neutral', 'Lưu trữ'],
      cancelled: ['badge-danger',  'Đã hủy']
    };
    const [cls, text] = map[status] || ['badge-neutral', status || 'Không rõ'];
    return `<span class="badge ${cls}">${esc(text)}</span>`;
  }

  function roleBadge(role) {
    const map = {
      student: 'badge-info',
      teacher: 'badge-accent',
      admin:   'badge-success'
    };
    return `<span class="badge ${map[role] || 'badge-neutral'}">${esc(ROLE_LABELS[role] || role)}</span>`;
  }

  // Toast Notifications
  function ensureToastStack() {
    let el = document.querySelector('.toast-stack');
    if (!el) {
      el = document.createElement('div');
      el.className = 'toast-stack';
      document.body.appendChild(el);
    }
    return el;
  }

  function toast(message, type = 'info') {
    const stack = ensureToastStack();
    const item = document.createElement('div');
    item.className = `toast ${type}`;
    const icon = type === 'success' ? '✓' : type === 'error' ? '!' : type === 'warning' ? '⚠' : 'ℹ';
    const text = window.ArchI18n ? window.ArchI18n.translateText(message) : message;
    item.innerHTML = `<strong style="font-size:15px">${icon}</strong><span>${esc(text)}</span>`;
    stack.appendChild(item);
    setTimeout(() => {
      item.style.opacity = '0';
      item.style.transform = 'translateY(8px)';
      item.style.transition = '0.2s ease';
      setTimeout(() => item.remove(), 220);
    }, 3200);
  }

  // Modal helpers
  function openModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.add('open');
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove('open');
  }

  function bindModalBackdrops() {
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) overlay.classList.remove('open');
      });
    });
  }

  // Render Public Top Navigation
  function mountPublicNav() {
    const target = document.getElementById('pubNav');
    if (!target) return;
    const page = currentPage();
    const user = ArchStore.getUser();
    const links = [
      { href: 'index.html', label: 'Trang chủ' },
      { href: 'visitor-course-overview.html', label: 'Giới thiệu môn học' },
      { href: 'visitor-project-gallery.html', label: 'Công trình mẫu' },
      { href: 'visitor-material-library.html', label: 'Thư viện vật liệu' }
    ];
    target.className = 'pub-nav';
    target.innerHTML = `
      <div class="container pub-nav-inner">
        <a href="index.html" class="brand">
          <span class="brand-mark">
            <img src="../assets/images/logo-light.png" alt="ArchStudio logo" class="logo-light">
            <img src="../assets/images/logo-dark.png" alt="ArchStudio logo" class="logo-dark">
          </span>
          <span></span>
        </a>
        <nav class="pub-links" id="pubLinks">
          ${links.map(l => `<a href="${l.href}" class="${page === l.href ? 'active' : ''}">${l.label}</a>`).join('')}
        </nav>
        <div class="pub-actions">
          ${controlsHtml()}
          ${user
            ? `<a href="${ArchStore.homeForRole(user.role)}" class="btn btn-blueprint btn-sm">Vào Studio (${ROLE_LABELS[user.role]})</a>`
            : `<a href="login.html" class="btn btn-outline btn-sm">Đăng nhập</a>
               <a href="register.html" class="btn btn-primary btn-sm btn-text-hide">Đăng ký</a>`
          }
          <button class="menu-toggle" type="button" id="pubMenuBtn" aria-label="Mở menu">☰</button>
        </div>
      </div>
    `;
    const btn = document.getElementById('pubMenuBtn');
    const nav = document.getElementById('pubLinks');
    if (btn && nav) btn.addEventListener('click', () => nav.classList.toggle('open'));
  }

  function mountFooter() {
    const target = document.getElementById('siteFooter');
    if (!target) return;
    target.className = 'site-footer';
    target.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div>
            <div class="brand" style="color:#fff;margin-bottom:10px">
              <span class="brand-mark">
                <img src="../assets/images/logo-light.png" alt="ArchStudio logo" class="logo-light">
                <img src="../assets/images/logo-dark.png" alt="ArchStudio logo" class="logo-dark">
              </span><span>ArchStudio</span>
            </div>
            <p style="color:#9BA8B1;font-size:13.5px;max-width:300px">
              Hệ thống hỗ trợ giảng dạy và học tập môn Kiến trúc — nguyên mẫu Web Frontend cho học phần CSE122.
            </p>
          </div>
          <div>
            <h4 style="color:#fff;font-size:13px;text-transform:uppercase;letter-spacing:.06em;margin-bottom:10px">Khám phá</h4>
            <div style="display:flex;flex-direction:column;gap:6px;font-size:13.5px">
              <a href="visitor-course-overview.html">Tổng quan môn học</a>
              <a href="visitor-project-gallery.html">Gallery công trình</a>
              <a href="visitor-material-library.html">Thư viện vật liệu</a>
            </div>
          </div>
          <div>
            <h4 style="color:#fff;font-size:13px;text-transform:uppercase;letter-spacing:.06em;margin-bottom:10px">Tài khoản</h4>
            <div style="display:flex;flex-direction:column;gap:6px;font-size:13.5px">
              <a href="login.html">Đăng nhập</a>
              <a href="register.html">Đăng ký</a>
              <a href="forgot-password.html">Quên mật khẩu</a>
            </div>
          </div>
          <div>
            <h4 style="color:#fff;font-size:13px;text-transform:uppercase;letter-spacing:.06em;margin-bottom:10px">Học phần CSE122</h4>
            <div style="font-size:13px;color:#9BA8B1;line-height:1.65">
              Phát triển ứng dụng Web cơ bản<br>
              Nhóm 3 sinh viên (SV1 · SV2 · SV3)<br>
              Dữ liệu mẫu: LocalStorage / JSON Server
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© 2026 ArchStudio — Nguyên mẫu học phần CSE122</span>
          <span><a href="404.html">Trang 404</a> · <a href="403.html">Trang 403</a></span>
        </div>
      </div>
    `;
  }

  // Render Authenticated App Shell with Role Guard
  function requireRole(allowedRoles, pageTitle) {
    const user = ArchStore.getUser();
    if (!user) {
      location.replace(`login.html?next=${encodeURIComponent(currentPage())}`);
      return null;
    }
    if (allowedRoles && allowedRoles.length && !allowedRoles.includes(user.role)) {
      location.replace('403.html');
      return null;
    }
    mountAppShell(user, pageTitle);
    return user;
  }

  function mountAppShell(user, pageTitle) {
    const page = currentPage();
    const sidebar = document.getElementById('appSidebar');
    const topbar = document.getElementById('appTopbar');
    const navItems = NAV_BY_ROLE[user.role] || [];
    const roleNotifs = ArchStore.list('notifications').filter(n => n.role === user.role || n.role === 'all');
    const unread = roleNotifs.filter(n => !n.read).length;

    if (sidebar) {
      sidebar.className = 'sidebar';
      sidebar.innerHTML = `
        <div class="sidebar-head">
          <a href="index.html" class="brand">
            <span class="brand-mark">
              <img src="../assets/images/logo-light.png" alt="ArchStudio logo" class="logo-light">
              <img src="../assets/images/logo-dark.png" alt="ArchStudio logo" class="logo-dark">
            </span>
            <span>ArchStudio</span>
          </a>
        </div>
        <div class="sidebar-role">
          <span>${esc(ROLE_LABELS[user.role] || user.role)}</span>
          <span class="mono" style="opacity:.8">CSE122</span>
        </div>
        <nav class="sidebar-nav">
          ${navItems.map(item => {
            if (item.section) return `<div class="sidebar-section">${esc(item.section)}</div>`;
            return `<a href="${item.href}" class="nav-item ${page === item.href ? 'active' : ''}">
              <span class="nav-icon">${icon(item.icon)}</span>
              <span>${esc(item.label)}</span>
            </a>`;
          }).join('')}
          <div class="sidebar-section">Tài khoản</div>
          <a href="#" class="nav-item" id="sidebarLogout">
            <span class="nav-icon">${icon('log-out')}</span><span>Đăng xuất</span>
          </a>
        </nav>
        <div class="sidebar-foot">
          <div class="avatar">${initials(user.name)}</div>
          <div class="sidebar-user">
            <strong>${esc(user.name)}</strong>
            <span>${esc(user.email)}</span>
          </div>
        </div>
      `;
      const lo = document.getElementById('sidebarLogout');
      if (lo) lo.addEventListener('click', (e) => {
        e.preventDefault();
        ArchStore.logout();
        location.href = 'login.html';
      });
    }

    let backdrop = document.getElementById('sidebarBackdrop');
    if (!backdrop && sidebar) {
      backdrop = document.createElement('div');
      backdrop.id = 'sidebarBackdrop';
      backdrop.className = 'sidebar-backdrop';
      document.body.appendChild(backdrop);
      backdrop.addEventListener('click', () => {
        sidebar.classList.remove('open');
        backdrop.classList.remove('open');
      });
    }

    if (topbar) {
      topbar.className = 'topbar';
      topbar.innerHTML = `
        <div class="topbar-left">
          <button type="button" class="menu-toggle" id="sideToggle" aria-label="Mở menu">☰</button>
          <div class="topbar-title">${esc(pageTitle || 'ArchStudio')}</div>
        </div>
        <div class="topbar-right">
          ${controlsHtml()}
          <a href="visitor-project-gallery.html" class="btn btn-ghost btn-sm">Xem trang công khai</a>
          <div class="profile-menu" id="notifMenu">
            <button type="button" class="icon-btn" id="notifMenuBtn" title="Thông báo" aria-haspopup="true" aria-expanded="false">
              ${icon('bell')}${unread ? '<span class="icon-dot"></span>' : ''}
            </button>
            <div class="profile-dropdown notif-dropdown" id="notifDropdown" role="menu">
              <div class="profile-drop-head flex justify-between items-center">
                <strong>Thông báo</strong>
                ${unread ? `<span class="profile-drop-badge">${unread}</span>` : '<span class="text-xs text-muted">0</span>'}
              </div>
              <div class="notif-drop-list">
                ${roleNotifs.length
                  ? roleNotifs.slice(0, 6).map(n => `
                    <a href="notifications.html" class="notif-drop-item ${n.read ? '' : 'unread'}" data-notif-id="${esc(n.id)}" role="menuitem">
                      <span class="notif-drop-dot"></span>
                      <span class="notif-drop-title">${esc(n.title)}</span>
                    </a>`).join('')
                  : '<div class="notif-drop-empty">Không có thông báo nào</div>'}
              </div>
              <a href="notifications.html" class="notif-drop-foot">Xem tất cả →</a>
            </div>
          </div>
          <div class="profile-menu" id="profileMenu">
            <button type="button" class="avatar avatar-sm profile-trigger" id="profileMenuBtn" title="${esc(user.name)}" aria-haspopup="true" aria-expanded="false">
              ${initials(user.name)}
              ${unread ? '<span class="profile-dot"></span>' : ''}
            </button>
            <div class="profile-dropdown" id="profileDropdown" role="menu">
              <div class="profile-drop-head">
                <strong>${esc(user.name)}</strong>
                <span>${esc(user.email)}</span>
              </div>
              <a href="profile.html" class="profile-drop-item ${page === 'profile.html' ? 'active' : ''}" role="menuitem">
                ${icon('circle-user', 'ui-icon-sm')}
                <span>Hồ sơ cá nhân</span>
              </a>
              <a href="notifications.html" class="profile-drop-item ${page === 'notifications.html' ? 'active' : ''}" role="menuitem">
                ${icon('bell', 'ui-icon-sm')}
                <span>Thông báo</span>
                ${unread ? `<span class="profile-drop-badge">${unread}</span>` : ''}
              </a>
              <a href="settings.html" class="profile-drop-item ${page === 'settings.html' ? 'active' : ''}" role="menuitem">
                ${icon('settings', 'ui-icon-sm')}
                <span>Cài đặt</span>
              </a>
              <div class="profile-drop-divider"></div>
              <button type="button" class="profile-drop-item profile-drop-danger" id="dropdownLogout" role="menuitem">
                ${icon('log-out', 'ui-icon-sm')}
                <span>Đăng xuất</span>
              </button>
            </div>
          </div>
        </div>
      `;
      const notifMenu = document.getElementById('notifMenu');
      const notifBtn = document.getElementById('notifMenuBtn');
      const notifDrop = document.getElementById('notifDropdown');
      const profileMenu = document.getElementById('profileMenu');
      const profileBtn = document.getElementById('profileMenuBtn');
      const profileDrop = document.getElementById('profileDropdown');

      const closeNotifMenu = () => {
        if (notifDrop) notifDrop.classList.remove('open');
        if (notifBtn) notifBtn.setAttribute('aria-expanded', 'false');
      };
      const closeProfileMenu = () => {
        if (profileDrop) profileDrop.classList.remove('open');
        if (profileBtn) profileBtn.setAttribute('aria-expanded', 'false');
      };

      if (notifBtn && notifDrop) {
        notifBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          closeProfileMenu();
          const isOpen = notifDrop.classList.toggle('open');
          notifBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        });
        notifDrop.querySelectorAll('[data-notif-id]').forEach(link => {
          link.addEventListener('click', () => {
            const id = link.getAttribute('data-notif-id');
            if (id) ArchStore.update('notifications', id, { read: true });
          });
        });
      }
      if (profileBtn && profileDrop) {
        profileBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          closeNotifMenu();
          const isOpen = profileDrop.classList.toggle('open');
          profileBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        });
      }
      document.addEventListener('click', (e) => {
        if (profileMenu && !profileMenu.contains(e.target)) closeProfileMenu();
        if (notifMenu && !notifMenu.contains(e.target)) closeNotifMenu();
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          closeProfileMenu();
          closeNotifMenu();
        }
      });
      const dropLogout = document.getElementById('dropdownLogout');
      if (dropLogout) dropLogout.addEventListener('click', () => {
        ArchStore.logout();
        location.href = 'login.html';
      });
      const toggle = document.getElementById('sideToggle');
      if (toggle && sidebar && backdrop) {
        toggle.addEventListener('click', () => {
          sidebar.classList.toggle('open');
          backdrop.classList.toggle('open');
        });
      }
    }

    bindModalBackdrops();
  }

  function renderEmpty(iconOrName, title, message, actionHtml) {
    const iconHtml = /^[a-z0-9-]+$/.test(String(iconOrName || ''))
      ? icon(iconOrName, 'ui-icon-xl')
      : iconOrName;
    return `
      <div class="state-box">
        <div class="state-icon">${iconHtml}</div>
        <h3>${esc(title)}</h3>
        <p>${esc(message)}</p>
        ${actionHtml || ''}
      </div>
    `;
  }

  function renderLoading(message = 'Đang tải dữ liệu...') {
    return `
      <div class="state-box">
        <div class="spinner" style="margin-bottom:12px"></div>
        <h3>${esc(message)}</h3>
        <p class="mb-0">Vui lòng chờ trong giây lát.</p>
      </div>
    `;
  }

  function fontLinks() {
    // Pages include Google Fonts in <head>; helper kept for consistency
  }

  return {
    ROLE_LABELS, esc, initials, statusBadge, roleBadge, icon,
    toast, openModal, closeModal, bindModalBackdrops,
    mountPublicNav, mountFooter, requireRole, mountAppShell,
    renderEmpty, renderLoading, fontLinks,
    getTheme, applyTheme, toggleTheme, controlsHtml
  };
})();

// Run VI/EN translation automatically on DOM ready if EN is selected
document.addEventListener('DOMContentLoaded', () => {
  if (window.ArchI18n) {
    window.ArchI18n.apply();
    window.ArchI18n.startObserver();
  }
});
