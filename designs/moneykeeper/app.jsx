// MoneyKeeper — Interactive Prototype
// Screens: Login, Register, Dashboard (list), Add/Edit Transaction

const { useState, useEffect, useRef, useMemo, Fragment } = React;

// ─── CSS ────────────────────────────────────────────────────────

const css = `
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
body{font-family:var(--font-sans);background:var(--color-bg);color:var(--color-text);line-height:1.6;min-height:100vh}
input,button,textarea,select{font-family:inherit;font-size:inherit}
button{cursor:pointer;border:none;background:none}
a{color:var(--color-primary);text-decoration:none}
@keyframes spin{to{transform:rotate(360deg)}}

/* Auth pages */
.auth-wrapper{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:20px;background:linear-gradient(135deg,#eff6ff 0%,#f8fafc 50%,#f1f5f9 100%)}
.auth-card{width:100%;max-width:400px;background:#fff;border-radius:20px;padding:36px;box-shadow:0 20px 25px -5px rgba(0,0,0,.1),0 8px 10px -6px rgba(0,0,0,.04)}
.auth-brand{text-align:center;margin-bottom:28px}
.auth-logo{width:64px;height:64px;border-radius:18px;background:#eff6ff;display:flex;align-items:center;justify-content:center;margin:0 auto 16px}
.auth-title{font-size:24px;font-weight:700;color:#0f172a;margin-bottom:4px}
.auth-subtitle{font-size:14px;color:#64748b}
.auth-form{display:flex;flex-direction:column;gap:16px}
.auth-error{display:flex;align-items:center;gap:8px;padding:10px 14px;background:#fef2f2;border-radius:6px;color:#dc2626;font-size:13px;font-weight:500}
.auth-submit{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;padding:12px;background:#2563eb;color:#fff;border-radius:10px;font-size:15px;font-weight:600;border:none;cursor:pointer;transition:150ms}
.auth-submit:hover{background:#1d4ed8}
.auth-submit:disabled{opacity:.7;cursor:not-allowed}
.auth-switch{text-align:center;margin-top:20px;font-size:14px;color:#64748b}
.auth-switch button{color:#2563eb;font-weight:600;font-size:14px;cursor:pointer;border:none;background:none;padding:0}

/* Form groups */
.fg-group{display:flex;flex-direction:column;gap:6px}
.fg-label{font-size:13px;font-weight:600;color:#0f172a;padding-left:2px}
.fg-wrap{display:flex;align-items:center;gap:10px;padding:10px 14px;border:1px solid #e2e8f0;border-radius:10px;background:#fff;transition:150ms;position:relative}
.fg-wrap:focus-within{border-color:#2563eb;box-shadow:0 0 0 3px rgba(37,99,235,.1)}
.fg-input{flex:1;border:none;outline:none;background:transparent;font-size:14px;color:#0f172a;width:100%}
.fg-eye{padding:2px;display:flex;cursor:pointer;background:none;border:none}
.spinner{display:inline-block;width:16px;height:16px;border:2px solid rgba(255,255,255,.3);border-top-color:#fff;border-radius:50%;animation:spin .6s linear infinite}

/* Dashboard shell */
.dash-shell{min-height:100vh;display:flex;flex-direction:column;background:#f8fafc}
.dash-body{display:flex;flex:1}

/* Mobile header */
.dash-mob-head{display:none;align-items:center;justify-content:space-between;padding:12px 16px;background:#fff;border-bottom:1px solid #e2e8f0;position:sticky;top:0;z-index:30}
.dash-mob-head-brand{display:flex;align-items:center;gap:8px;font-weight:700;font-size:17px}
.dash-mob-btn{padding:6px;display:flex;border-radius:6px;cursor:pointer;background:none;border:none}

/* Mobile drawer */
.dash-mob-drawer{position:fixed;inset:0;background:rgba(0,0,0,.3);z-index:50;display:none}
.dash-mob-drawer-inner{position:absolute;top:0;left:0;width:280px;height:100%;background:#fff;padding:20px;display:flex;flex-direction:column;gap:16px;box-shadow:0 20px 25px -5px rgba(0,0,0,.1)}
.dash-mob-drawer-user{display:flex;align-items:center;gap:12px;padding-bottom:16px;border-bottom:1px solid #e2e8f0}
.dash-mob-drawer-logout{display:flex;align-items:center;gap:8px;padding:10px 12px;border-radius:10px;color:#dc2626;font-weight:500;font-size:14px;cursor:pointer;background:#fef2f2;border:none}

/* Sidebar */
.dash-sidebar{width:240px;background:#fff;border-right:1px solid #e2e8f0;display:flex;flex-direction:column;flex-shrink:0}
.dash-side-hd{padding:20px 20px 16px}
.dash-side-brand{display:flex;align-items:center;gap:10px;font-weight:700;font-size:20px;letter-spacing:-.3px}
.dash-side-nav{flex:1;padding:0 12px}
.dash-side-nav-item{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:10px;background:#eff6ff;color:#2563eb;font-weight:600;font-size:14px}
.dash-side-ft{padding:12px 16px;border-top:1px solid #e2e8f0}
.dash-side-user{display:flex;align-items:center;gap:10px}
.dash-avatar{width:34px;height:34px;border-radius:50%;background:#2563eb;display:flex;align-items:center;justify-content:center;flex-shrink:0;color:#fff}
.dash-side-logout{padding:4px;display:flex;border-radius:6px;cursor:pointer;background:none;border:none}

/* Main */
.dash-main{flex:1;padding:28px 32px;max-width:960px;width:100%}
.dash-topbar{display:flex;align-items:center;justify-content:space-between;margin-bottom:24px}
.dash-topbar h2{font-size:22px;font-weight:700}
.dash-add-desk{display:flex;align-items:center;gap:8px;padding:10px 20px;background:#2563eb;color:#fff;border-radius:10px;font-size:14px;font-weight:600;border:none;cursor:pointer;transition:150ms}
.dash-add-desk:hover{background:#1d4ed8}

/* Summary */
.dash-summary{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-bottom:24px}
.dash-sum-card{background:#fff;border-radius:14px;padding:18px 20px;box-shadow:0 1px 2px rgba(0,0,0,.05);border:1px solid #f1f5f9}
.dash-sum-label{display:flex;align-items:center;gap:6px;font-size:13px;color:#64748b;margin-bottom:8px;font-weight:500}
.dash-sum-amount{font-size:24px;font-weight:700;letter-spacing:-.5px}

/* Filter */
.dash-filter{display:flex;gap:6px;margin-bottom:20px;background:#fff;border-radius:10px;padding:4px;box-shadow:0 1px 2px rgba(0,0,0,.05);border:1px solid #f1f5f9;width:fit-content}
.dash-filter-btn{padding:6px 18px;border-radius:6px;font-size:13px;font-weight:500;color:#64748b;cursor:pointer;background:none;border:none;transition:150ms}
.dash-filter-btn:hover{color:#0f172a;background:#f1f5f9}
.dash-filter-btn-active{padding:6px 18px;border-radius:6px;font-size:13px;font-weight:600;color:#fff;background:#2563eb;cursor:default;border:none;box-shadow:0 1px 2px rgba(0,0,0,.05)}

/* Transaction list */
.dash-list{display:flex;flex-direction:column;gap:8px}
.dash-empty{text-align:center;padding:60px 20px;background:#fff;border-radius:14px;border:1px solid #f1f5f9}
.dash-empty p{margin-top:12px;color:#64748b}
.dash-empty button{display:inline-flex;align-items:center;gap:6px;margin-top:16px;padding:10px 24px;background:#2563eb;color:#fff;border-radius:10px;font-size:14px;font-weight:600;border:none;cursor:pointer}

/* Transaction row */
.tx-row{display:flex;align-items:center;gap:14px;padding:14px 18px;background:#fff;border-radius:14px;box-shadow:0 1px 2px rgba(0,0,0,.05);border:1px solid #f1f5f9;transition:150ms;position:relative}
.tx-row:hover{border-color:#e2e8f0;box-shadow:0 4px 6px -1px rgba(0,0,0,.07)}
.tx-icon{width:42px;height:42px;border-radius:10px;display:flex;align-items:center;justify-content:center;flex-shrink:0}
.tx-info{flex:1;min-width:0}
.tx-note{font-size:14px;font-weight:600;color:#0f172a;margin-bottom:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tx-meta{display:flex;align-items:center;gap:8px;font-size:12px;color:#64748b}
.tx-cat{padding:1px 8px;border-radius:10px;background:#f8fafc;font-size:11px;font-weight:500}
.tx-amount{font-size:16px;font-weight:700;font-family:"SF Mono","JetBrains Mono","Fira Code",monospace;white-space:nowrap;letter-spacing:-.3px}
.tx-act-wrap{position:relative;flex-shrink:0}
.tx-more{padding:6px;display:flex;border-radius:6px;cursor:pointer;background:none;border:none}
.tx-more:hover{background:#f1f5f9}
.tx-drop{position:absolute;right:0;top:100%;margin-top:4px;background:#fff;border-radius:10px;box-shadow:0 10px 15px -3px rgba(0,0,0,.08);border:1px solid #e2e8f0;padding:4px;z-index:10;min-width:120px}
.tx-drop button{display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:6px;font-size:13px;font-weight:500;cursor:pointer;width:100%;border:none;background:none;text-align:left}
.tx-drop button:hover{background:#f8fafc}

/* FAB */
.dash-fab{display:none;position:fixed;bottom:24px;right:24px;width:56px;height:56px;border-radius:50%;background:#2563eb;color:#fff;box-shadow:0 10px 15px -3px rgba(0,0,0,.08);align-items:center;justify-content:center;z-index:20;cursor:pointer;border:none;transition:150ms}
.dash-fab:hover{background:#1d4ed8;transform:scale(1.05)}

/* Modal */
.modal-overlay{position:fixed;inset:0;background:rgba(0,0,0,.4);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:20px;z-index:100}
.modal-panel{width:100%;max-width:480px;max-height:90vh;overflow:auto;background:#fff;border-radius:20px;padding:28px;box-shadow:0 20px 25px -5px rgba(0,0,0,.1)}
.modal-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:22px}
.modal-head h3{font-size:18px;font-weight:700}
.modal-close{padding:4px;display:flex;border-radius:6px;cursor:pointer;background:none;border:none}
.modal-close:hover{background:#f1f5f9}
.modal-toggle{display:flex;gap:8px;margin-bottom:20px}
.modal-toggle-btn{flex:1;display:flex;align-items:center;justify-content:center;gap:6px;padding:10px;border-radius:10px;font-size:14px;font-weight:600;border:2px solid #e2e8f0;background:#fff;cursor:pointer;transition:150ms}
.modal-toggle-btn:hover{background:#f8fafc}
.modal-toggle-danger{flex:1;display:flex;align-items:center;justify-content:center;gap:6px;padding:10px;border-radius:10px;font-size:14px;font-weight:600;border:2px solid #dc2626;background:#fef2f2;color:#dc2626;cursor:default}
.modal-toggle-success{flex:1;display:flex;align-items:center;justify-content:center;gap:6px;padding:10px;border-radius:10px;font-size:14px;font-weight:600;border:2px solid #16a34a;background:#f0fdf4;color:#16a34a;cursor:default}
.modal-currency{font-size:18px;font-weight:600;color:#64748b;position:absolute;left:14px;pointer-events:none}
.modal-cat-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.modal-cat-btn{display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 6px;border-radius:10px;border:2px solid #e2e8f0;background:#fff;font-size:11px;font-weight:500;color:#64748b;cursor:pointer;transition:150ms}
.modal-cat-btn:hover{border-color:#93c5fd;background:#eff6ff}
.modal-cat-active{display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 6px;border-radius:10px;border:2px solid #2563eb;background:#eff6ff;font-size:11px;font-weight:600;color:#2563eb;cursor:default}
.modal-actions{display:flex;gap:10px;margin-top:22px}
.modal-cancel{flex:1;padding:12px;border-radius:10px;font-size:14px;font-weight:600;border:1px solid #e2e8f0;background:#fff;cursor:pointer}
.modal-cancel:hover{background:#f8fafc}
.modal-save{flex:1;display:flex;align-items:center;justify-content:center;gap:6px;padding:12px;border-radius:10px;font-size:14px;font-weight:600;background:#2563eb;color:#fff;border:none;cursor:pointer}
.modal-save:hover{background:#1d4ed8}

/* Responsive */
@media(max-width:768px){
  .dash-sidebar{display:none!important}
  .dash-mob-head{display:flex!important}
  .dash-mob-drawer-show{display:block!important}
  .dash-main{padding:16px!important}
  .dash-summary{grid-template-columns:1fr!important;gap:10px!important}
  .dash-fab{display:flex!important}
  .dash-add-desk{display:none!important}
  .dash-topbar h2{font-size:18px!important}
  .modal-cat-grid{grid-template-columns:repeat(3,1fr)!important}
}
@media(min-width:769px){
  .dash-fab{display:none!important}
  .dash-mob-drawer-show{display:none!important}
}
@media(max-width:480px){
  .modal-panel{padding:20px!important;border-radius:16px!important}
  .auth-card{padding:24px!important}
}
`;

// ─── Form group component ──────────────────────────────────────

function FormGroup({ label, children }) {
  return (
    <div className="fg-group">
      <label className="fg-label">{label}</label>
      {children}
    </div>
  );
}

function InputWrap({ children }) {
  return <div className="fg-wrap">{children}</div>;
}

// ─── Auth screens ──────────────────────────────────────────────

function LoginScreen({ onLogin, onGoRegister }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!username.trim()) { setError('请输入用户名'); return; }
    if (!password) { setError('请输入密码'); return; }
    setLoading(true);
    setTimeout(() => { setLoading(false); onLogin({ username: username.trim(), token: 'mock-jwt-token' }); }, 600);
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-brand">
          <div className="auth-logo"><Icon name="piggy-bank" size={36} color="#2563eb" /></div>
          <h1 className="auth-title">MoneyKeeper</h1>
          <p className="auth-subtitle">简洁记账，轻松管理</p>
        </div>
        <form className="auth-form" onSubmit={handleSubmit}>
          {error && <div className="auth-error"><Icon name="alert-circle" size={16} />{error}</div>}
          <FormGroup label="用户名">
            <InputWrap>
              <Icon name="user" size={18} color="var(--color-text-muted)" />
              <input className="fg-input" type="text" placeholder="请输入用户名" value={username}
                onChange={e => setUsername(e.target.value)} autoFocus />
            </InputWrap>
          </FormGroup>
          <FormGroup label="密码">
            <InputWrap>
              <Icon name="lock" size={18} color="var(--color-text-muted)" />
              <input className="fg-input" type={showPw ? 'text' : 'password'} placeholder="请输入密码"
                value={password} onChange={e => setPassword(e.target.value)} />
              <button type="button" className="fg-eye" onClick={() => setShowPw(!showPw)}>
                <Icon name={showPw ? 'eye-off' : 'eye'} size={18} color="var(--color-text-muted)" />
              </button>
            </InputWrap>
          </FormGroup>
          <button type="submit" className="auth-submit" disabled={loading}>
            {loading ? <span className="spinner" /> : <Icon name="log-in" size={18} />}
            {loading ? '登录中...' : '登录'}
          </button>
        </form>
        <p className="auth-switch">还没有账号？<button onClick={onGoRegister}>立即注册</button></p>
      </div>
    </div>
  );
}

function RegisterScreen({ onRegister, onGoLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!username.trim()) { setError('请输入用户名'); return; }
    if (username.trim().length < 3) { setError('用户名至少3个字符'); return; }
    if (password.length < 6) { setError('密码至少6位'); return; }
    if (password !== confirmPassword) { setError('两次密码不一致'); return; }
    setLoading(true);
    setTimeout(() => { setLoading(false); onRegister(); }, 600);
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-brand">
          <div className="auth-logo"><Icon name="piggy-bank" size={36} color="#2563eb" /></div>
          <h1 className="auth-title">创建账号</h1>
          <p className="auth-subtitle">开始你的记账之旅</p>
        </div>
        <form className="auth-form" onSubmit={handleSubmit}>
          {error && <div className="auth-error"><Icon name="alert-circle" size={16} />{error}</div>}
          <FormGroup label="用户名">
            <InputWrap>
              <Icon name="user" size={18} color="var(--color-text-muted)" />
              <input className="fg-input" type="text" placeholder="至少3个字符" value={username}
                onChange={e => setUsername(e.target.value)} autoFocus />
            </InputWrap>
          </FormGroup>
          <FormGroup label="密码">
            <InputWrap>
              <Icon name="lock" size={18} color="var(--color-text-muted)" />
              <input className="fg-input" type={showPw ? 'text' : 'password'} placeholder="至少6位"
                value={password} onChange={e => setPassword(e.target.value)} />
            </InputWrap>
          </FormGroup>
          <FormGroup label="确认密码">
            <InputWrap>
              <Icon name="lock" size={18} color="var(--color-text-muted)" />
              <input className="fg-input" type={showPw ? 'text' : 'password'} placeholder="再次输入密码"
                value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} />
              <button type="button" className="fg-eye" onClick={() => setShowPw(!showPw)}>
                <Icon name={showPw ? 'eye-off' : 'eye'} size={18} color="var(--color-text-muted)" />
              </button>
            </InputWrap>
          </FormGroup>
          <button type="submit" className="auth-submit" disabled={loading}>
            {loading ? <span className="spinner" /> : <Icon name="plus-circle" size={18} />}
            {loading ? '注册中...' : '注册'}
          </button>
        </form>
        <p className="auth-switch">已有账号？<button onClick={onGoLogin}>返回登录</button></p>
      </div>
    </div>
  );
}

// ─── Dashboard ─────────────────────────────────────────────────

function DashboardScreen({ user, transactions: initialTx, onLogout }) {
  const [transactions, setTransactions] = useState(initialTx);
  const [filter, setFilter] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editTx, setEditTx] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const filtered = useMemo(() => {
    if (filter === 'income') return transactions.filter(t => t.type === 'income');
    if (filter === 'expense') return transactions.filter(t => t.type === 'expense');
    return transactions;
  }, [transactions, filter]);

  const summary = useMemo(() => computeSummary(transactions), [transactions]);

  const handleAdd = (newTx) => {
    const id = Math.max(0, ...transactions.map(t => t.id)) + 1;
    setTransactions(prev => [{ ...newTx, id, createdAt: new Date().toISOString() }, ...prev]);
    setShowAddModal(false);
  };

  const handleEdit = (updatedTx) => {
    setTransactions(prev => prev.map(t => t.id === updatedTx.id ? updatedTx : t));
    setEditTx(null);
  };

  const handleDelete = (id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const closeModal = () => { setShowAddModal(false); setEditTx(null); };

  return (
    <div className="dash-shell">
      {/* Mobile header */}
      <header className="dash-mob-head">
        <button className="dash-mob-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          <Icon name={mobileMenuOpen ? 'x' : 'menu'} size={22} />
        </button>
        <span className="dash-mob-head-brand">
          <Icon name="piggy-bank" size={22} color="#2563eb" />
          MoneyKeeper
        </span>
        <button className="dash-mob-btn" onClick={onLogout} title="退出登录">
          <Icon name="log-out" size={20} />
        </button>
      </header>

      {/* Mobile menu drawer */}
      {mobileMenuOpen && (
        <div className={`dash-mob-drawer ${mobileMenuOpen ? 'dash-mob-drawer-show' : ''}`} onClick={() => setMobileMenuOpen(false)}>
          <div className="dash-mob-drawer-inner" onClick={e => e.stopPropagation()}>
            <div className="dash-mob-drawer-user">
              <div className="dash-avatar"><Icon name="user" size={22} color="#fff" /></div>
              <div>
                <div style={{fontWeight:600}}>{user.username}</div>
                <div style={{fontSize:13,color:'#64748b'}}>欢迎回来</div>
              </div>
            </div>
            <button className="dash-mob-drawer-logout" onClick={onLogout}>
              <Icon name="log-out" size={18} />退出登录
            </button>
          </div>
        </div>
      )}

      <div className="dash-body">
        {/* Desktop sidebar */}
        <aside className="dash-sidebar">
          <div className="dash-side-hd">
            <div className="dash-side-brand">
              <Icon name="piggy-bank" size={28} color="#2563eb" />
              MoneyKeeper
            </div>
          </div>
          <nav className="dash-side-nav">
            <div className="dash-side-nav-item"><Icon name="list" size={20} />记账本</div>
          </nav>
          <div className="dash-side-ft">
            <div className="dash-side-user">
              <div className="dash-avatar"><Icon name="user" size={18} color="#fff" /></div>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontWeight:600,fontSize:14,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{user.username}</div>
                <div style={{fontSize:12,color:'#64748b'}}>在线</div>
              </div>
              <button className="dash-side-logout" onClick={onLogout} title="退出登录">
                <Icon name="log-out" size={18} color="#94a3b8" />
              </button>
            </div>
          </div>
        </aside>

        {/* Main content */}
        <main className="dash-main">
          <div className="dash-topbar">
            <h2>记账本</h2>
            <button className="dash-add-desk" onClick={() => setShowAddModal(true)}>
              <Icon name="plus" size={18} />记一笔
            </button>
          </div>

          {/* Summary cards */}
          <div className="dash-summary">
            <div className="dash-sum-card">
              <div className="dash-sum-label">
                <Icon name="wallet" size={16} color="#2563eb" />当前余额
              </div>
              <div className="dash-sum-amount" style={{color: summary.balance >= 0 ? '#2563eb' : '#dc2626'}}>
                {formatCurrency(summary.balance)}
              </div>
            </div>
            <div className="dash-sum-card">
              <div className="dash-sum-label">
                <Icon name="trending-up" size={16} color="#16a34a" />收入
              </div>
              <div className="dash-sum-amount" style={{color:'#16a34a'}}>
                {formatCurrency(summary.totalIncome)}
              </div>
            </div>
            <div className="dash-sum-card">
              <div className="dash-sum-label">
                <Icon name="trending-down" size={16} color="#dc2626" />支出
              </div>
              <div className="dash-sum-amount" style={{color:'#dc2626'}}>
                {formatCurrency(summary.totalExpense)}
              </div>
            </div>
          </div>

          {/* Filter tabs */}
          <div className="dash-filter">
            {[
              { key: 'all', label: '全部' },
              { key: 'income', label: '收入' },
              { key: 'expense', label: '支出' },
            ].map(tab => (
              <button key={tab.key} className={filter === tab.key ? 'dash-filter-btn-active' : 'dash-filter-btn'}
                onClick={() => setFilter(tab.key)}>{tab.label}</button>
            ))}
          </div>

          {/* Transaction list */}
          <div className="dash-list">
            {filtered.length === 0 ? (
              <div className="dash-empty">
                <Icon name="list" size={48} color="#94a3b8" />
                <p>暂无记录</p>
                <button onClick={() => setShowAddModal(true)}><Icon name="plus" size={16} />记第一笔</button>
              </div>
            ) : (
              filtered.map(tx => (
                <TransactionRow key={tx.id} tx={tx} onEdit={() => setEditTx(tx)} onDelete={() => handleDelete(tx.id)} />
              ))
            )}
          </div>
        </main>
      </div>

      {/* FAB — mobile only */}
      <button className="dash-fab" onClick={() => setShowAddModal(true)} title="记一笔">
        <Icon name="plus" size={24} color="#fff" />
      </button>

      {/* Add / Edit modal */}
      {(showAddModal || editTx) && (
        <TransactionModal
          tx={editTx}
          onSave={editTx ? handleEdit : handleAdd}
          onClose={closeModal}
        />
      )}
    </div>
  );
}

// ─── Transaction row ───────────────────────────────────────────

function TransactionRow({ tx, onEdit, onDelete }) {
  const [showActions, setShowActions] = useState(false);
  const isIncome = tx.type === 'income';
  const sign = isIncome ? '+' : '-';
  const color = isIncome ? '#16a34a' : '#dc2626';
  const bg = isIncome ? '#f0fdf4' : '#fef2f2';

  return (
    <div className="tx-row">
      <div className="tx-icon" style={{background: bg}}>
        <Icon name={getCategoryIcon(tx.type, tx.category)} size={20} color={color} />
      </div>
      <div className="tx-info">
        <div className="tx-note">{tx.note || getCategoryLabel(tx.type, tx.category)}</div>
        <div className="tx-meta">
          <span className="tx-cat">{getCategoryLabel(tx.type, tx.category)}</span>
          <span>{formatDate(tx.date)}</span>
        </div>
      </div>
      <div className="tx-amount" style={{color}}>{sign}{formatCurrency(tx.amount)}</div>
      <div className="tx-act-wrap">
        <button className="tx-more" onClick={() => setShowActions(!showActions)}>
          <Icon name="more-horizontal" size={18} color="#94a3b8" />
        </button>
        {showActions && (
          <div className="tx-drop">
            <button onClick={() => { onEdit(); setShowActions(false); }}>
              <Icon name="edit" size={15} />编辑
            </button>
            <button style={{color:'#dc2626'}} onClick={() => { onDelete(); setShowActions(false); }}>
              <Icon name="trash" size={15} color="#dc2626" />删除
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Transaction modal ─────────────────────────────────────────

function TransactionModal({ tx, onSave, onClose }) {
  const isEdit = !!tx;
  const [type, setType] = useState(tx?.type || 'expense');
  const [amount, setAmount] = useState(tx ? String(tx.amount) : '');
  const [category, setCategory] = useState(tx?.category || (type === 'income' ? 'salary' : 'food'));
  const [date, setDate] = useState(tx?.date || new Date().toISOString().split('T')[0]);
  const [note, setNote] = useState(tx?.note || '');
  const [error, setError] = useState('');

  const categories = useMemo(() => getCategories(type), [type]);

  useEffect(() => {
    if (!isEdit) setCategory(type === 'income' ? 'salary' : 'food');
  }, [type, isEdit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const num = parseFloat(amount);
    if (!amount || isNaN(num) || num <= 0) { setError('请输入有效的金额'); return; }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) { setError('请输入有效日期'); return; }
    onSave({
      ...(tx ? { id: tx.id, createdAt: tx.createdAt } : {}),
      type, amount: num, category, date, note: note.trim(),
    });
  };

  const overlayRef = useRef(null);

  return (
    <div className="modal-overlay" ref={overlayRef} onClick={(e) => { if (e.target === overlayRef.current) onClose(); }}>
      <div className="modal-panel">
        <div className="modal-head">
          <h3>{isEdit ? '编辑记录' : '记一笔'}</h3>
          <button className="modal-close" onClick={onClose}><Icon name="x" size={20} /></button>
        </div>
        <form onSubmit={handleSubmit}>
          {error && <div className="auth-error" style={{marginBottom:16}}><Icon name="alert-circle" size={16} />{error}</div>}

          <div className="modal-toggle">
            <button type="button" className={type === 'expense' ? 'modal-toggle-danger' : 'modal-toggle-btn'}
              onClick={() => setType('expense')}><Icon name="minus" size={16} />支出</button>
            <button type="button" className={type === 'income' ? 'modal-toggle-success' : 'modal-toggle-btn'}
              onClick={() => setType('income')}><Icon name="plus" size={16} />收入</button>
          </div>

          <FormGroup label="金额">
            <InputWrap>
              <span className="modal-currency">¥</span>
              <input className="fg-input" style={{fontSize:22,fontWeight:600,paddingLeft:28}} type="number"
                step="0.01" min="0.01" placeholder="0.00" value={amount}
                onChange={e => setAmount(e.target.value)} autoFocus />
            </InputWrap>
          </FormGroup>

          <FormGroup label="分类">
            <div className="modal-cat-grid">
              {categories.map(c => (
                <button key={c.value} type="button"
                  className={category === c.value ? 'modal-cat-active' : 'modal-cat-btn'}
                  onClick={() => setCategory(c.value)}>
                  <Icon name={c.icon} size={16} />{c.label}
                </button>
              ))}
            </div>
          </FormGroup>

          <FormGroup label="日期">
            <InputWrap>
              <Icon name="calendar" size={18} color="#94a3b8" />
              <input className="fg-input" type="date" value={date} onChange={e => setDate(e.target.value)} />
            </InputWrap>
          </FormGroup>

          <FormGroup label="备注">
            <InputWrap>
              <Icon name="edit" size={18} color="#94a3b8" />
              <input className="fg-input" type="text" placeholder="添加备注（可选）" value={note}
                onChange={e => setNote(e.target.value)} />
            </InputWrap>
          </FormGroup>

          <div className="modal-actions">
            <button type="button" className="modal-cancel" onClick={onClose}>取消</button>
            <button type="submit" className="modal-save">
              <Icon name="check" size={18} />{isEdit ? '保存' : '添加'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ─── App root ──────────────────────────────────────────────────

function App() {
  const [screen, setScreen] = useState('login');
  const [user, setUser] = useState(null);
  const [transactions] = useState(MOCK_TRANSACTIONS);

  const handleLogin = (u) => { setUser(u); setScreen('dashboard'); };
  const handleLogout = () => { setUser(null); setScreen('login'); };
  const handleRegister = () => { setScreen('login'); };

  if (screen === 'dashboard' && user) {
    return <DashboardScreen user={user} transactions={transactions} onLogout={handleLogout} />;
  }
  if (screen === 'register') {
    return <RegisterScreen onRegister={handleRegister} onGoLogin={() => setScreen('login')} />;
  }
  return <LoginScreen onLogin={handleLogin} onGoRegister={() => setScreen('register')} />;
}

// Inject CSS
const styleEl = document.createElement('style');
styleEl.textContent = css;
document.head.appendChild(styleEl);

// Mount
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
