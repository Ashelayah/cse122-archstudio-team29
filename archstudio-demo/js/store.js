/* ==========================================================================
   ArchStudio — Mock API Store (LocalStorage + optional JSON Server mode)
   Ready for CSE122 demos offline or with `npx json-server data/db.json`
   ========================================================================== */

window.ArchStore = (function () {
  const DB_KEY = 'archstudio_db_v2';
  const SESSION_KEY = 'archstudio_session_v1';
  const SETTINGS_KEY = 'archstudio_settings_v1';

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadDB() {
    try {
      const raw = localStorage.getItem(DB_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) { /* ignore */ }
    const seed = clone(window.ARCH_SEED || {});
    localStorage.setItem(DB_KEY, JSON.stringify(seed));
    return seed;
  }

  function saveDB(db) {
    localStorage.setItem(DB_KEY, JSON.stringify(db));
  }

  function resetDB() {
    const seed = clone(window.ARCH_SEED || {});
    saveDB(seed);
    return seed;
  }

  function genId(prefix) {
    return prefix + '_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
  }

  // Generic CRUD
  function list(collection) {
    const db = loadDB();
    return clone(db[collection] || []);
  }

  function get(collection, id) {
    const db = loadDB();
    const item = (db[collection] || []).find(x => x.id === id);
    return item ? clone(item) : null;
  }

  function create(collection, data, prefix) {
    const db = loadDB();
    if (!db[collection]) db[collection] = [];
    const item = Object.assign({ id: genId(prefix || collection.slice(0, 2)) }, data);
    db[collection].unshift(item);
    saveDB(db);
    return clone(item);
  }

  function update(collection, id, patch) {
    const db = loadDB();
    if (!db[collection]) return null;
    const idx = db[collection].findIndex(x => x.id === id);
    if (idx === -1) return null;
    db[collection][idx] = Object.assign({}, db[collection][idx], patch);
    saveDB(db);
    return clone(db[collection][idx]);
  }

  function remove(collection, id) {
    const db = loadDB();
    if (!db[collection]) return false;
    const before = db[collection].length;
    db[collection] = db[collection].filter(x => x.id !== id);
    saveDB(db);
    return db[collection].length < before;
  }

  // Auth Session
  function getUser() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return get('users', parsed.id) || parsed;
    } catch (e) {
      return null;
    }
  }

  function setUser(user) {
    if (!user) {
      localStorage.removeItem(SESSION_KEY);
      return;
    }
    const safe = clone(user);
    delete safe.password;
    localStorage.setItem(SESSION_KEY, JSON.stringify(safe));
  }

  function login(email, password) {
    const users = list('users');
    const found = users.find(u => u.email.toLowerCase() === String(email).trim().toLowerCase());
    if (!found) return { ok: false, message: 'Không tìm thấy tài khoản với email này.' };
    if (found.status === 'inactive') return { ok: false, message: 'Tài khoản đã bị vô hiệu hóa. Liên hệ Quản trị viên.' };
    if (found.password !== password) return { ok: false, message: 'Mật khẩu không chính xác.' };
    setUser(found);
    return { ok: true, user: found };
  }

  function register({ name, email, password, role, className }) {
    const users = list('users');
    if (users.some(u => u.email.toLowerCase() === email.trim().toLowerCase())) {
      return { ok: false, message: 'Email này đã được đăng ký.' };
    }
    const user = create('users', {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
      role: role || 'student',
      className: className || 'KT-K67A',
      studentCode: role === 'student' ? '225101' + Math.floor(1000 + Math.random() * 8999) : '',
      status: 'active',
      bio: 'Thành viên mới của ArchStudio.',
      joinedAt: new Date().toISOString().slice(0, 10)
    }, 'u');
    setUser(user);
    return { ok: true, user };
  }

  function logout() {
    localStorage.removeItem(SESSION_KEY);
  }

  function getSettings() {
    try {
      const raw = localStorage.getItem(SETTINGS_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) { /* ignore */ }
    return {
      emailAlerts: true,
      gradeAlerts: true,
      gridOverlay: true,
      unit: 'm',
      language: 'vi',
      apiMode: 'localStorage'
    };
  }

  function saveSettings(patch) {
    const next = Object.assign({}, getSettings(), patch);
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
    return next;
  }

  function pushNotification(role, title, body) {
    create('notifications', {
      role,
      title,
      body,
      time: 'Vừa xong',
      read: false
    }, 'nt');
  }

  function homeForRole(role) {
    if (role === 'student') return 'student-dashboard.html';
    if (role === 'teacher') return 'teacher-dashboard.html';
    if (role === 'admin') return 'admin-dashboard.html';
    return 'index.html';
  }

  return {
    list, get, create, update, remove, resetDB,
    getUser, setUser, login, register, logout,
    getSettings, saveSettings, pushNotification, homeForRole
  };
})();
