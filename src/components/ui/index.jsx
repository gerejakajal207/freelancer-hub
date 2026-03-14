import './ui.css';

/* ── Button ─────────────────────────────────────────── */
export function Button({ variant = 'outline', size = 'md', children, onClick, style, type = 'button' }) {
  return (
    <button
      type={type}
      className={`btn btn-${variant} btn-${size}`}
      onClick={onClick}
      style={style}
    >
      {children}
    </button>
  );
}

/* ── Badge ──────────────────────────────────────────── */
export function Badge({ variant = 'muted', children }) {
  return <span className={`badge badge-${variant}`}>{children}</span>;
}

/* ── Card ───────────────────────────────────────────── */
export function Card({ children, padding = true, style, className = '' }) {
  return (
    <div className={`card ${padding ? 'card-pad' : ''} ${className}`} style={style}>
      {children}
    </div>
  );
}

/* ── Input ──────────────────────────────────────────── */
export function Input({ label, type = 'text', placeholder, value, onChange, defaultValue, style }) {
  return (
    <div className="field">
      {label && <label className="field-label">{label}</label>}
      <input
        className="field-input"
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        defaultValue={defaultValue}
        style={style}
      />
    </div>
  );
}

/* ── Textarea ───────────────────────────────────────── */
export function Textarea({ label, placeholder, value, onChange, defaultValue, rows = 3 }) {
  return (
    <div className="field">
      {label && <label className="field-label">{label}</label>}
      <textarea
        className="field-input"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        defaultValue={defaultValue}
        rows={rows}
        style={{ resize: 'vertical' }}
      />
    </div>
  );
}

/* ── Select ─────────────────────────────────────────── */
export function Select({ label, children, value, onChange, style }) {
  return (
    <div className="field">
      {label && <label className="field-label">{label}</label>}
      <select className="field-input field-select" value={value} onChange={onChange} style={style}>
        {children}
      </select>
    </div>
  );
}

/* ── Modal ──────────────────────────────────────────── */
export function Modal({ title, children, onClose, maxWidth = 480 }) {
  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-box animate-in" style={{ maxWidth }}>
        <div className="modal-header">
          <h3 className="modal-title serif">{title}</h3>
          <button className="btn btn-ghost btn-sm modal-close" onClick={onClose}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}

/* ── ProgressBar ────────────────────────────────────── */
export function ProgressBar({ value, max, variant = 'default' }) {
  const pct = max > 0 ? Math.min((value / max) * 100, 100) : 0;
  const isHigh = pct > 90;
  return (
    <div className="progress-track">
      <div
        className={`progress-fill ${isHigh ? 'progress-red' : `progress-${variant}`}`}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

/* ── StatCard ───────────────────────────────────────── */
export function StatCard({ label, value, sub, valueColor, className = '' }) {
  return (
    <Card className={className}>
      <div className="stat-label">{label}</div>
      <div className="stat-number" style={valueColor ? { color: valueColor } : {}}>{value}</div>
      {sub && <div className="stat-sub">{sub}</div>}
    </Card>
  );
}

/* ── Toggle ─────────────────────────────────────────── */
export function Toggle({ checked, onChange }) {
  return (
    <button
      className="toggle"
      style={{ background: checked ? 'var(--ink)' : 'var(--sand3)' }}
      onClick={() => onChange(!checked)}
    >
      <span className="toggle-thumb" style={{ left: checked ? 19 : 3 }} />
    </button>
  );
}

/* ── SearchInput ────────────────────────────────────── */
export function SearchInput({ value, onChange, placeholder = 'Search…' }) {
  return (
    <div className="search-wrap">
      <svg className="search-icon" width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="var(--ink4)" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
      </svg>
      <input className="field-input" placeholder={placeholder} value={value} onChange={e => onChange(e.target.value)} />
    </div>
  );
}

/* ── Tabs ───────────────────────────────────────────── */
export function Tabs({ tabs, active, onChange }) {
  return (
    <div className="tabs-bar">
      {tabs.map(([key, label]) => (
        <div
          key={key}
          className={`tab-item ${active === key ? 'tab-active' : ''}`}
          onClick={() => onChange(key)}
        >
          {label}
        </div>
      ))}
    </div>
  );
}

/* ── Table ──────────────────────────────────────────── */
export function Table({ columns, rows, onRowClick }) {
  return (
    <table className="data-table">
      <thead>
        <tr>{columns.map(col => <th key={col.key}>{col.label}</th>)}</tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i} onClick={() => onRowClick?.(row)} style={onRowClick ? { cursor: 'pointer' } : {}}>
            {columns.map(col => (
              <td key={col.key} className={col.strong ? 'td-strong' : ''} style={col.style}>
                {col.render ? col.render(row) : row[col.key]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/* ── Avatar ─────────────────────────────────────────── */
export function Avatar({ initials, hue, size = 40 }) {
  return (
    <div
      className="avatar"
      style={{
        width: size, height: size,
        background: `hsl(${hue}, 35%, 92%)`,
        color: `hsl(${hue}, 45%, 35%)`,
        fontSize: size * 0.3,
      }}
    >
      {initials}
    </div>
  );
}
