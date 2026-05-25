import { useState, useEffect, useRef } from "react";

// ── Styles ──────────────────────────────────────────────────────────────────
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@300;400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #0b0c0f;
    --surface: #13151a;
    --surface2: #1c1f27;
    --border: #2a2d38;
    --accent: #c8fb57;
    --accent2: #57c8fb;
    --danger: #fb5757;
    --warn: #fbb957;
    --text: #e8eaf0;
    --muted: #6b7080;
    --font-display: 'Syne', sans-serif;
    --font-mono: 'DM Mono', monospace;
    --radius: 10px;
    --transition: 0.18s cubic-bezier(.4,0,.2,1);
  }

  body { background: var(--bg); color: var(--text); font-family: var(--font-display); min-height: 100vh; }

  /* ── Auth Screen ── */
  .auth-wrap {
    min-height: 100vh; display: flex; align-items: center; justify-content: center;
    background: radial-gradient(ellipse 80% 60% at 50% -10%, #1e2a0f 0%, var(--bg) 70%);
  }
  .auth-card {
    width: 100%; max-width: 420px; padding: 48px 40px; background: var(--surface);
    border: 1px solid var(--border); border-radius: 18px;
    box-shadow: 0 40px 80px #000a, 0 0 0 1px #ffffff05;
    animation: fadeUp .5s ease both;
  }
  .auth-logo { font-size: 13px; font-weight: 700; letter-spacing: .18em; color: var(--accent); text-transform: uppercase; margin-bottom: 32px; }
  .auth-title { font-size: 28px; font-weight: 800; line-height: 1.1; margin-bottom: 6px; }
  .auth-sub { color: var(--muted); font-size: 14px; margin-bottom: 36px; font-family: var(--font-mono); font-weight: 300; }
  .field { display: flex; flex-direction: column; gap: 6px; margin-bottom: 18px; }
  .field label { font-size: 11px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: var(--muted); }
  .field input {
    background: var(--surface2); border: 1px solid var(--border); color: var(--text);
    border-radius: 8px; padding: 12px 14px; font-family: var(--font-mono); font-size: 14px;
    outline: none; transition: border-color var(--transition), box-shadow var(--transition);
  }
  .field input:focus { border-color: var(--accent); box-shadow: 0 0 0 3px #c8fb5720; }
  .btn-primary {
    width: 100%; padding: 13px; background: var(--accent); color: #0b0c0f;
    border: none; border-radius: 8px; font-family: var(--font-display); font-size: 15px;
    font-weight: 700; cursor: pointer; transition: opacity var(--transition), transform var(--transition);
    margin-top: 8px;
  }
  .btn-primary:hover { opacity: .88; transform: translateY(-1px); }
  .btn-primary:active { transform: translateY(0); }
  .auth-toggle { text-align: center; margin-top: 20px; font-size: 13px; color: var(--muted); }
  .auth-toggle span { color: var(--accent); cursor: pointer; font-weight: 600; }
  .auth-toggle span:hover { text-decoration: underline; }
  .auth-error { background: #fb575720; border: 1px solid var(--danger); color: var(--danger); border-radius: 7px; padding: 10px 14px; font-size: 13px; margin-bottom: 16px; font-family: var(--font-mono); }

  /* ── App Shell ── */
  .app { display: flex; min-height: 100vh; }

  /* ── Sidebar ── */
  .sidebar {
    width: 250px; flex-shrink: 0; background: var(--surface); border-right: 1px solid var(--border);
    display: flex; flex-direction: column; padding: 28px 0; position: fixed; top: 0; bottom: 0; left: 0;
    z-index: 100; transition: transform var(--transition);
  }
  .sidebar-logo { padding: 0 24px 28px; font-size: 13px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; color: var(--accent); }
  .sidebar-section { padding: 0 12px 6px; }
  .sidebar-label { font-size: 10px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; color: var(--muted); padding: 4px 12px 8px; }
  .nav-item {
    display: flex; align-items: center; gap: 10px; padding: 9px 12px; border-radius: 7px;
    cursor: pointer; transition: background var(--transition), color var(--transition);
    font-size: 14px; font-weight: 600; color: var(--muted); margin-bottom: 2px;
  }
  .nav-item:hover { background: var(--surface2); color: var(--text); }
  .nav-item.active { background: #c8fb5715; color: var(--accent); }
  .nav-item .badge {
    margin-left: auto; background: var(--surface2); color: var(--muted);
    font-size: 11px; padding: 1px 7px; border-radius: 20px; font-family: var(--font-mono);
  }
  .nav-item.active .badge { background: #c8fb5720; color: var(--accent); }
  .sidebar-bottom { margin-top: auto; padding: 0 12px; }
  .user-chip {
    display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 8px;
    background: var(--surface2); border: 1px solid var(--border);
  }
  .avatar { width: 32px; height: 32px; border-radius: 50%; background: var(--accent); display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 800; color: #0b0c0f; flex-shrink: 0; }
  .user-info .name { font-size: 13px; font-weight: 700; }
  .user-info .role { font-size: 11px; color: var(--muted); font-family: var(--font-mono); }
  .logout-btn { margin-left: auto; color: var(--muted); cursor: pointer; font-size: 16px; transition: color var(--transition); }
  .logout-btn:hover { color: var(--danger); }

  /* ── Main ── */
  .main { margin-left: 250px; flex: 1; display: flex; flex-direction: column; min-height: 100vh; }
  .topbar {
    position: sticky; top: 0; z-index: 50; background: var(--bg); border-bottom: 1px solid var(--border);
    padding: 18px 32px; display: flex; align-items: center; gap: 16px;
    backdrop-filter: blur(12px);
  }
  .topbar-title { font-size: 22px; font-weight: 800; flex: 1; }
  .topbar-actions { display: flex; align-items: center; gap: 10px; }
  .search-box {
    display: flex; align-items: center; gap: 8px; background: var(--surface); border: 1px solid var(--border);
    border-radius: 8px; padding: 8px 14px;
  }
  .search-box input { background: none; border: none; outline: none; color: var(--text); font-family: var(--font-mono); font-size: 13px; width: 180px; }
  .search-box input::placeholder { color: var(--muted); }
  .btn-add {
    display: flex; align-items: center; gap: 7px; padding: 9px 16px; background: var(--accent);
    color: #0b0c0f; border: none; border-radius: 8px; font-family: var(--font-display);
    font-size: 13px; font-weight: 700; cursor: pointer; transition: opacity var(--transition), transform var(--transition); white-space: nowrap;
  }
  .btn-add:hover { opacity: .88; transform: translateY(-1px); }

  /* ── Content ── */
  .content { padding: 28px 32px; flex: 1; }

  /* ── Stats Row ── */
  .stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 28px; }
  .stat-card {
    background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius);
    padding: 20px; display: flex; flex-direction: column; gap: 8px;
    animation: fadeUp .4s ease both;
  }
  .stat-card:nth-child(2) { animation-delay: .05s; }
  .stat-card:nth-child(3) { animation-delay: .1s; }
  .stat-card:nth-child(4) { animation-delay: .15s; }
  .stat-label { font-size: 11px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: var(--muted); }
  .stat-value { font-size: 32px; font-weight: 800; line-height: 1; }
  .stat-card.green .stat-value { color: var(--accent); }
  .stat-card.blue .stat-value { color: var(--accent2); }
  .stat-card.warn .stat-value { color: var(--warn); }
  .stat-card.red .stat-value { color: var(--danger); }

  /* ── Kanban / Board ── */
  .board { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
  .column { display: flex; flex-direction: column; gap: 12px; }
  .col-header {
    display: flex; align-items: center; gap: 8px; padding: 10px 14px;
    background: var(--surface); border: 1px solid var(--border); border-radius: 9px;
    font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: .08em;
  }
  .col-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
  .col-count { margin-left: auto; font-family: var(--font-mono); font-size: 12px; color: var(--muted); }
  .col-todo .col-dot { background: var(--muted); }
  .col-inprogress .col-dot { background: var(--warn); }
  .col-done .col-dot { background: var(--accent); }

  /* ── Task Card ── */
  .task-card {
    background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius);
    padding: 16px; cursor: pointer; transition: border-color var(--transition), transform var(--transition), box-shadow var(--transition);
    animation: fadeUp .35s ease both;
    position: relative; overflow: hidden;
  }
  .task-card::before {
    content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 3px;
    background: var(--border); transition: background var(--transition);
  }
  .task-card.priority-high::before { background: var(--danger); }
  .task-card.priority-medium::before { background: var(--warn); }
  .task-card.priority-low::before { background: var(--accent2); }
  .task-card:hover { border-color: #4a4d5a; transform: translateY(-2px); box-shadow: 0 8px 24px #0006; }
  .task-title { font-size: 14px; font-weight: 700; margin-bottom: 8px; line-height: 1.4; }
  .task-desc { font-size: 12px; color: var(--muted); font-family: var(--font-mono); font-weight: 300; line-height: 1.5; margin-bottom: 12px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .task-footer { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
  .tag {
    font-size: 10px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase;
    padding: 3px 8px; border-radius: 4px; font-family: var(--font-mono);
  }
  .tag-priority-high { background: #fb575720; color: var(--danger); }
  .tag-priority-medium { background: #fbb95720; color: var(--warn); }
  .tag-priority-low { background: #57c8fb20; color: var(--accent2); }
  .task-date { margin-left: auto; font-size: 11px; color: var(--muted); font-family: var(--font-mono); }
  .task-actions { display: flex; gap: 4px; position: absolute; top: 12px; right: 12px; opacity: 0; transition: opacity var(--transition); }
  .task-card:hover .task-actions { opacity: 1; }
  .icon-btn {
    width: 26px; height: 26px; display: flex; align-items: center; justify-content: center;
    border-radius: 5px; border: 1px solid var(--border); background: var(--surface2);
    cursor: pointer; font-size: 12px; color: var(--muted); transition: all var(--transition);
  }
  .icon-btn:hover { background: var(--border); color: var(--text); }
  .icon-btn.delete:hover { background: #fb575730; color: var(--danger); border-color: var(--danger); }

  /* ── Modal ── */
  .modal-overlay {
    position: fixed; inset: 0; background: #000b; z-index: 200;
    display: flex; align-items: center; justify-content: center; padding: 24px;
    animation: fadeIn .2s ease both;
  }
  .modal {
    background: var(--surface); border: 1px solid var(--border); border-radius: 16px;
    padding: 32px; width: 100%; max-width: 500px; max-height: 90vh; overflow-y: auto;
    animation: fadeUp .25s ease both;
    box-shadow: 0 40px 80px #0008;
  }
  .modal-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 24px; }
  .modal-title { font-size: 20px; font-weight: 800; }
  .modal-close { width: 32px; height: 32px; border-radius: 7px; border: 1px solid var(--border); background: var(--surface2); display: flex; align-items: center; justify-content: center; cursor: pointer; color: var(--muted); transition: all var(--transition); }
  .modal-close:hover { background: var(--border); color: var(--text); }
  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
  .field select { background: var(--surface2); border: 1px solid var(--border); color: var(--text); border-radius: 8px; padding: 12px 14px; font-family: var(--font-mono); font-size: 14px; outline: none; transition: border-color var(--transition); }
  .field select:focus { border-color: var(--accent); }
  .field textarea { background: var(--surface2); border: 1px solid var(--border); color: var(--text); border-radius: 8px; padding: 12px 14px; font-family: var(--font-mono); font-size: 14px; outline: none; resize: vertical; min-height: 90px; transition: border-color var(--transition); }
  .field textarea:focus { border-color: var(--accent); }
  .modal-footer { display: flex; gap: 10px; justify-content: flex-end; margin-top: 24px; }
  .btn-cancel { padding: 10px 20px; background: var(--surface2); border: 1px solid var(--border); color: var(--text); border-radius: 7px; font-family: var(--font-display); font-size: 14px; font-weight: 600; cursor: pointer; transition: all var(--transition); }
  .btn-cancel:hover { background: var(--border); }
  .btn-save { padding: 10px 24px; background: var(--accent); border: none; color: #0b0c0f; border-radius: 7px; font-family: var(--font-display); font-size: 14px; font-weight: 700; cursor: pointer; transition: opacity var(--transition); }
  .btn-save:hover { opacity: .88; }

  /* ── List View ── */
  .list-view { display: flex; flex-direction: column; gap: 8px; }
  .list-item {
    display: flex; align-items: center; gap: 14px; background: var(--surface);
    border: 1px solid var(--border); border-radius: 9px; padding: 14px 18px;
    cursor: pointer; transition: border-color var(--transition), transform var(--transition);
    animation: fadeUp .3s ease both;
  }
  .list-item:hover { border-color: #4a4d5a; transform: translateX(3px); }
  .list-item .check { width: 18px; height: 18px; border-radius: 5px; border: 2px solid var(--border); display: flex; align-items: center; justify-content: center; flex-shrink: 0; transition: all var(--transition); cursor: pointer; }
  .list-item .check.checked { background: var(--accent); border-color: var(--accent); color: #0b0c0f; }
  .list-item .task-main { flex: 1; }
  .list-item .task-name { font-size: 14px; font-weight: 600; }
  .list-item .task-name.done { text-decoration: line-through; color: var(--muted); }
  .list-item .task-meta { font-size: 12px; color: var(--muted); font-family: var(--font-mono); margin-top: 2px; }

  /* ── Filters ── */
  .filters { display: flex; gap: 8px; margin-bottom: 20px; flex-wrap: wrap; }
  .filter-btn { padding: 6px 14px; border-radius: 6px; border: 1px solid var(--border); background: var(--surface); color: var(--muted); font-family: var(--font-display); font-size: 12px; font-weight: 600; cursor: pointer; transition: all var(--transition); }
  .filter-btn:hover { border-color: #4a4d5a; color: var(--text); }
  .filter-btn.active { background: #c8fb5715; border-color: var(--accent); color: var(--accent); }
  .view-toggle { display: flex; gap: 4px; background: var(--surface); border: 1px solid var(--border); border-radius: 7px; padding: 3px; }
  .view-btn { padding: 5px 10px; border-radius: 5px; border: none; background: none; color: var(--muted); cursor: pointer; font-size: 14px; transition: all var(--transition); }
  .view-btn.active { background: var(--surface2); color: var(--text); }

  /* ── Empty ── */
  .empty { text-align: center; padding: 60px 24px; color: var(--muted); }
  .empty-icon { font-size: 40px; margin-bottom: 12px; }
  .empty h3 { font-size: 16px; font-weight: 700; color: var(--text); margin-bottom: 6px; }
  .empty p { font-size: 13px; font-family: var(--font-mono); }

  /* ── Toast ── */
  .toast-wrap { position: fixed; bottom: 24px; right: 24px; z-index: 999; display: flex; flex-direction: column; gap: 8px; }
  .toast { display: flex; align-items: center; gap: 10px; padding: 12px 18px; border-radius: 9px; border: 1px solid var(--border); background: var(--surface); font-size: 13px; font-weight: 600; min-width: 240px; animation: slideIn .25s ease both; box-shadow: 0 8px 24px #0006; }
  .toast.success { border-color: #c8fb5740; color: var(--accent); }
  .toast.error { border-color: #fb575740; color: var(--danger); }
  .toast.info { border-color: #57c8fb40; color: var(--accent2); }

  /* ── Mobile ── */
  .hamburger { display: none; }
  @media (max-width: 900px) {
    .sidebar { transform: translateX(-100%); }
    .sidebar.open { transform: translateX(0); }
    .main { margin-left: 0; }
    .board { grid-template-columns: 1fr; }
    .stats { grid-template-columns: 1fr 1fr; }
    .hamburger { display: flex; align-items: center; justify-content: center; width: 36px; height: 36px; border-radius: 7px; border: 1px solid var(--border); background: var(--surface2); cursor: pointer; font-size: 18px; color: var(--muted); }
    .topbar { padding: 14px 18px; }
    .content { padding: 18px; }
    .search-box input { width: 120px; }
    .form-row { grid-template-columns: 1fr; }
    .sidebar-overlay { position: fixed; inset: 0; background: #000a; z-index: 99; }
  }
  @media (max-width: 500px) {
    .stats { grid-template-columns: 1fr 1fr; }
    .auth-card { padding: 32px 22px; }
  }

  /* ── Keyframes ── */
  @keyframes fadeUp { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  @keyframes slideIn { from { opacity: 0; transform: translateX(20px); } to { opacity: 1; transform: translateX(0); } }

  /* ── Live dot ── */
  .live-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--accent); margin-right: 2px; animation: pulse 2s infinite; }
  @keyframes pulse { 0%,100% { opacity: 1; box-shadow: 0 0 0 0 #c8fb5760; } 50% { opacity: .6; box-shadow: 0 0 0 6px #c8fb5700; } }

  /* ── Progress bar ── */
  .progress-track { height: 4px; background: var(--surface2); border-radius: 4px; overflow: hidden; margin-top: 8px; }
  .progress-fill { height: 100%; background: var(--accent); border-radius: 4px; transition: width .5s cubic-bezier(.4,0,.2,1); }
`;

// ── Helpers ────────────────────────────────────────────────────────────────
const uid = () => Math.random().toString(36).slice(2, 10);
const fmt = (d) => new Date(d).toLocaleDateString("en-GB", { day: "2-digit", month: "short" });
const USERS_KEY = "tm_users";
const TASKS_KEY = "tm_tasks";
const AUTH_KEY  = "tm_auth";

const loadJSON = (key, def) => { try { return JSON.parse(localStorage.getItem(key)) || def; } catch { return def; } };
const saveJSON = (key, val) => localStorage.setItem(key, JSON.stringify(val));

const DEMO_USER = { id: "demo", name: "Demo User", email: "demo@tasks.app", password: "demo123", role: "Admin" };

const SAMPLE_TASKS = [
  { id: uid(), title: "Design system audit", desc: "Review all UI components and document inconsistencies before the Q3 launch.", status: "todo", priority: "high", category: "Design", due: "2026-06-10", createdAt: Date.now() },
  { id: uid(), title: "API rate limiting", desc: "Implement per-user rate limits on the REST endpoints to prevent abuse.", status: "inprogress", priority: "high", category: "Backend", due: "2026-06-05", createdAt: Date.now() - 1e7 },
  { id: uid(), title: "Write onboarding docs", desc: "Create a step-by-step guide for new engineers joining the project.", status: "inprogress", priority: "medium", category: "Docs", due: "2026-06-15", createdAt: Date.now() - 2e7 },
  { id: uid(), title: "Set up CI/CD pipeline", desc: "Configure GitHub Actions workflows for automated testing and deployment.", status: "done", priority: "high", category: "DevOps", due: "2026-05-30", createdAt: Date.now() - 5e7 },
  { id: uid(), title: "Mobile responsiveness pass", desc: "Fix layout issues on screens below 480px across the main app views.", status: "todo", priority: "medium", category: "Frontend", due: "2026-06-20", createdAt: Date.now() - 3e6 },
  { id: uid(), title: "Update dependencies", desc: "Bump all outdated npm packages and resolve breaking changes.", status: "done", priority: "low", category: "Maintenance", due: "2026-05-28", createdAt: Date.now() - 8e7 },
  { id: uid(), title: "Analytics dashboard", desc: "Build a real-time dashboard to visualise key product metrics.", status: "todo", priority: "low", category: "Frontend", due: "2026-07-01", createdAt: Date.now() - 1e6 },
];

// ── Toast ──────────────────────────────────────────────────────────────────
function Toast({ toasts }) {
  return (
    <div className="toast-wrap">
      {toasts.map(t => (
        <div key={t.id} className={`toast ${t.type}`}>
          <span>{t.type === "success" ? "✓" : t.type === "error" ? "✕" : "ℹ"}</span>
          {t.msg}
        </div>
      ))}
    </div>
  );
}

function useToast() {
  const [toasts, setToasts] = useState([]);
  const add = (msg, type = "success") => {
    const id = uid();
    setToasts(p => [...p, { id, msg, type }]);
    setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), 3000);
  };
  return { toasts, add };
}

// ── Auth ───────────────────────────────────────────────────────────────────
function AuthScreen({ onLogin }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const handleSubmit = () => {
    setError("");
    const users = loadJSON(USERS_KEY, [DEMO_USER]);
    if (mode === "login") {
      const u = users.find(u => u.email === form.email && u.password === form.password);
      if (!u) return setError("Invalid email or password.");
      onLogin(u);
    } else {
      if (!form.name || !form.email || !form.password) return setError("All fields are required.");
      if (form.password.length < 6) return setError("Password must be at least 6 characters.");
      if (users.find(u => u.email === form.email)) return setError("Email already registered.");
      const u = { id: uid(), name: form.name, email: form.email, password: form.password, role: "Member" };
      saveJSON(USERS_KEY, [...users, u]);
      onLogin(u);
    }
  };

  const set = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }));

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="auth-logo">▣ TaskFlow</div>
        <h1 className="auth-title">{mode === "login" ? "Welcome back." : "Create account."}</h1>
        <p className="auth-sub">{mode === "login" ? "Sign in to your workspace" : "Get started for free today"}</p>
        {error && <div className="auth-error">{error}</div>}
        {mode === "register" && (
          <div className="field">
            <label>Full name</label>
            <input placeholder="Your name" value={form.name} onChange={set("name")} />
          </div>
        )}
        <div className="field">
          <label>Email address</label>
          <input type="email" placeholder="you@example.com" value={form.email} onChange={set("email")} onKeyDown={e => e.key === "Enter" && handleSubmit()} />
        </div>
        <div className="field">
          <label>Password</label>
          <input type="password" placeholder={mode === "login" ? "Your password" : "Min. 6 characters"} value={form.password} onChange={set("password")} onKeyDown={e => e.key === "Enter" && handleSubmit()} />
        </div>
        <button className="btn-primary" onClick={handleSubmit}>
          {mode === "login" ? "Sign in →" : "Create account →"}
        </button>
        {mode === "login" && (
          <p className="auth-sub" style={{ marginTop: 14, fontSize: 12 }}>Demo: demo@tasks.app / demo123</p>
        )}
        <p className="auth-toggle">
          {mode === "login" ? "Don't have an account? " : "Already have an account? "}
          <span onClick={() => { setMode(m => m === "login" ? "register" : "login"); setError(""); }}>
            {mode === "login" ? "Sign up" : "Sign in"}
          </span>
        </p>
      </div>
    </div>
  );
}

// ── Task Modal ─────────────────────────────────────────────────────────────
function TaskModal({ task, onSave, onClose }) {
  const blank = { title: "", desc: "", status: "todo", priority: "medium", category: "General", due: "" };
  const [form, setForm] = useState(task || blank);
  const set = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }));

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">{task ? "Edit Task" : "New Task"}</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="field">
          <label>Task title *</label>
          <input placeholder="What needs to be done?" value={form.title} onChange={set("title")} />
        </div>
        <div className="field">
          <label>Description</label>
          <textarea placeholder="Add more details..." value={form.desc} onChange={set("desc")} />
        </div>
        <div className="form-row">
          <div className="field">
            <label>Status</label>
            <select value={form.status} onChange={set("status")}>
              <option value="todo">To Do</option>
              <option value="inprogress">In Progress</option>
              <option value="done">Done</option>
            </select>
          </div>
          <div className="field">
            <label>Priority</label>
            <select value={form.priority} onChange={set("priority")}>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
        </div>
        <div className="form-row">
          <div className="field">
            <label>Category</label>
            <select value={form.category} onChange={set("category")}>
              {["General","Frontend","Backend","Design","DevOps","Docs","Maintenance"].map(c => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label>Due date</label>
            <input type="date" value={form.due} onChange={set("due")} />
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn-cancel" onClick={onClose}>Cancel</button>
          <button className="btn-save" onClick={() => form.title.trim() && onSave(form)}>
            {task ? "Save changes" : "Create task"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Kanban Board ───────────────────────────────────────────────────────────
function Board({ tasks, onEdit, onDelete, onStatusChange }) {
  const cols = [
    { key: "todo",       label: "To Do",       cls: "col-todo" },
    { key: "inprogress", label: "In Progress",  cls: "col-inprogress" },
    { key: "done",       label: "Done",         cls: "col-done" },
  ];
  return (
    <div className="board">
      {cols.map(col => {
        const items = tasks.filter(t => t.status === col.key);
        return (
          <div key={col.key} className="column">
            <div className={`col-header ${col.cls}`}>
              <span className="col-dot" />
              {col.label}
              <span className="col-count">{items.length}</span>
            </div>
            {items.length === 0 && (
              <div className="empty" style={{ padding: "30px 16px" }}>
                <div style={{ fontSize: 24 }}>○</div>
                <p style={{ marginTop: 6 }}>No tasks here</p>
              </div>
            )}
            {items.map((t, i) => (
              <div key={t.id} className={`task-card priority-${t.priority}`} style={{ animationDelay: `${i * 0.04}s` }}>
                <div className="task-actions">
                  <div className="icon-btn" onClick={() => onEdit(t)} title="Edit">✎</div>
                  <div className="icon-btn delete" onClick={() => onDelete(t.id)} title="Delete">✕</div>
                </div>
                <div className="task-title">{t.title}</div>
                {t.desc && <div className="task-desc">{t.desc}</div>}
                <div className="task-footer">
                  <span className={`tag tag-priority-${t.priority}`}>{t.priority}</span>
                  <span className="tag" style={{ background: "var(--surface2)", color: "var(--muted)" }}>{t.category}</span>
                  {t.due && <span className="task-date">{fmt(t.due)}</span>}
                </div>
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}

// ── List View ──────────────────────────────────────────────────────────────
function ListView({ tasks, onEdit, onDelete, onToggle }) {
  if (!tasks.length) return (
    <div className="empty"><div className="empty-icon">📋</div><h3>No tasks found</h3><p>Create a task or adjust your filters.</p></div>
  );
  return (
    <div className="list-view">
      {tasks.map((t, i) => (
        <div key={t.id} className="list-item" style={{ animationDelay: `${i * 0.03}s` }}>
          <div className={`check ${t.status === "done" ? "checked" : ""}`} onClick={() => onToggle(t)} title="Toggle done">
            {t.status === "done" && "✓"}
          </div>
          <div className="task-main">
            <div className={`task-name ${t.status === "done" ? "done" : ""}`}>{t.title}</div>
            <div className="task-meta">{t.category} · {t.priority} priority{t.due ? ` · due ${fmt(t.due)}` : ""}</div>
          </div>
          <span className={`tag tag-priority-${t.priority}`}>{t.priority}</span>
          <div style={{ display: "flex", gap: 4 }}>
            <div className="icon-btn" onClick={() => onEdit(t)}>✎</div>
            <div className="icon-btn delete" onClick={() => onDelete(t.id)}>✕</div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ── Main App ───────────────────────────────────────────────────────────────
export default function App() {
  const [user, setUser]       = useState(() => loadJSON(AUTH_KEY, null));
  const [tasks, setTasks]     = useState(() => {
    const stored = loadJSON(TASKS_KEY, null);
    if (stored) return stored;
    saveJSON(TASKS_KEY, SAMPLE_TASKS);
    return SAMPLE_TASKS;
  });
  const [modal, setModal]     = useState(null); // null | "new" | task-object
  const [view, setView]       = useState("board");
  const [filter, setFilter]   = useState("all");
  const [search, setSearch]   = useState("");
  const [nav, setNav]         = useState("tasks");
  const [sidebar, setSidebar] = useState(false);
  const { toasts, add }       = useToast();

  // persist tasks
  useEffect(() => saveJSON(TASKS_KEY, tasks), [tasks]);
  useEffect(() => saveJSON(AUTH_KEY, user), [user]);

  const logout = () => { saveJSON(AUTH_KEY, null); setUser(null); };

  // CRUD
  const createTask = (form) => {
    const t = { ...form, id: uid(), createdAt: Date.now() };
    setTasks(p => [t, ...p]);
    setModal(null);
    add("Task created ✓");
  };
  const updateTask = (form) => {
    setTasks(p => p.map(t => t.id === form.id ? { ...t, ...form } : t));
    setModal(null);
    add("Task updated", "info");
  };
  const deleteTask = (id) => {
    setTasks(p => p.filter(t => t.id !== id));
    add("Task deleted", "error");
  };
  const toggleTask = (task) => {
    const next = task.status === "done" ? "todo" : "done";
    setTasks(p => p.map(t => t.id === task.id ? { ...t, status: next } : t));
    add(next === "done" ? "Marked as done ✓" : "Moved to To Do", "info");
  };

  // Filter & search
  const visible = tasks.filter(t => {
    if (filter !== "all" && t.status !== filter) return false;
    if (search && !t.title.toLowerCase().includes(search.toLowerCase()) && !t.category.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  // Stats
  const total      = tasks.length;
  const done       = tasks.filter(t => t.status === "done").length;
  const inprogress = tasks.filter(t => t.status === "inprogress").length;
  const overdue    = tasks.filter(t => t.due && new Date(t.due) < new Date() && t.status !== "done").length;
  const progress   = total ? Math.round((done / total) * 100) : 0;

  const navItems = [
    { key: "tasks",    icon: "◈", label: "All Tasks",   count: total },
    { key: "today",    icon: "◷", label: "Due Today",   count: tasks.filter(t => t.due === new Date().toISOString().slice(0,10)).length },
    { key: "overdue",  icon: "⚠", label: "Overdue",     count: overdue },
  ];

  if (!user) return (
    <>
      <style>{CSS}</style>
      <AuthScreen onLogin={setUser} />
    </>
  );

  return (
    <>
      <style>{CSS}</style>
      <div className="app">
        {/* Mobile overlay */}
        {sidebar && <div className="sidebar-overlay" onClick={() => setSidebar(false)} />}

        {/* Sidebar */}
        <nav className={`sidebar ${sidebar ? "open" : ""}`}>
          <div className="sidebar-logo">▣ TaskFlow</div>
          <div className="sidebar-section">
            <div className="sidebar-label">Navigation</div>
            {navItems.map(n => (
              <div key={n.key} className={`nav-item ${nav === n.key ? "active" : ""}`}
                onClick={() => { setNav(n.key); setSidebar(false); }}>
                <span>{n.icon}</span> {n.label}
                <span className="badge">{n.count}</span>
              </div>
            ))}
          </div>
          <div className="sidebar-bottom">
            <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "4px 12px 12px", fontSize: 12, color: "var(--muted)" }}>
              <span className="live-dot" /> Live sync active
            </div>
            <div style={{ padding: "0 0 8px" }}>
              <div style={{ height: 4, background: "var(--surface2)", borderRadius: 4, margin: "0 12px", overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${progress}%`, background: "var(--accent)", borderRadius: 4, transition: "width .5s" }} />
              </div>
              <div style={{ fontSize: 11, color: "var(--muted)", padding: "5px 12px 0", fontFamily: "var(--font-mono)" }}>{progress}% complete</div>
            </div>
            <div className="user-chip">
              <div className="avatar">{user.name[0].toUpperCase()}</div>
              <div className="user-info">
                <div className="name">{user.name}</div>
                <div className="role">{user.role}</div>
              </div>
              <span className="logout-btn" title="Sign out" onClick={logout}>⏻</span>
            </div>
          </div>
        </nav>

        {/* Main */}
        <main className="main">
          <header className="topbar">
            <button className="hamburger" onClick={() => setSidebar(s => !s)}>☰</button>
            <h1 className="topbar-title">
              {nav === "tasks" ? "All Tasks" : nav === "today" ? "Due Today" : "Overdue"}
            </h1>
            <div className="topbar-actions">
              <div className="search-box">
                <span style={{ color: "var(--muted)", fontSize: 14 }}>⌕</span>
                <input placeholder="Search tasks…" value={search} onChange={e => setSearch(e.target.value)} />
              </div>
              <button className="btn-add" onClick={() => setModal("new")}>+ New Task</button>
            </div>
          </header>

          <div className="content">
            {/* Stats */}
            <div className="stats">
              <div className="stat-card green">
                <div className="stat-label">Total Tasks</div>
                <div className="stat-value">{total}</div>
              </div>
              <div className="stat-card blue">
                <div className="stat-label">In Progress</div>
                <div className="stat-value">{inprogress}</div>
              </div>
              <div className="stat-card green">
                <div className="stat-label">Completed</div>
                <div className="stat-value">{done}</div>
              </div>
              <div className="stat-card red">
                <div className="stat-label">Overdue</div>
                <div className="stat-value">{overdue}</div>
              </div>
            </div>

            {/* Toolbar */}
            <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap", alignItems: "center" }}>
              <div className="filters">
                {[["all","All"],["todo","To Do"],["inprogress","In Progress"],["done","Done"]].map(([k,l]) => (
                  <button key={k} className={`filter-btn ${filter === k ? "active" : ""}`} onClick={() => setFilter(k)}>{l}</button>
                ))}
              </div>
              <div className="view-toggle" style={{ marginLeft: "auto" }}>
                <button className={`view-btn ${view === "board" ? "active" : ""}`} onClick={() => setView("board")} title="Board">⊞</button>
                <button className={`view-btn ${view === "list" ? "active" : ""}`} onClick={() => setView("list")} title="List">☰</button>
              </div>
            </div>

            {/* Task view */}
            {view === "board"
              ? <Board tasks={visible} onEdit={setModal} onDelete={deleteTask} onStatusChange={toggleTask} />
              : <ListView tasks={visible} onEdit={setModal} onDelete={deleteTask} onToggle={toggleTask} />
            }
          </div>
        </main>
      </div>

      {/* Modals */}
      {modal === "new" && <TaskModal onSave={createTask} onClose={() => setModal(null)} />}
      {modal && modal !== "new" && <TaskModal task={modal} onSave={t => updateTask({ ...modal, ...t })} onClose={() => setModal(null)} />}

      {/* Toasts */}
      <Toast toasts={toasts} />
    </>
  );
}
