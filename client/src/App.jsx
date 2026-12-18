import { useCallback, useEffect, useState } from 'react';
import { api } from './api';

const STATUSES = ['Applied', 'Interview', 'Offer', 'Rejected'];
const EMPTY = { company: '', role: '', status: 'Applied', location: '', link: '', notes: '' };
const fmt = (d) => new Date(d).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });

export default function App() {
  const [items, setItems] = useState([]);
  const [stats, setStats] = useState({});
  const [status, setStatus] = useState('');
  const [q, setQ] = useState('');
  const [form, setForm] = useState(EMPTY);
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    try {
      const p = new URLSearchParams();
      if (status) p.set('status', status);
      if (q.trim()) p.set('q', q.trim());
      const [list, s] = await Promise.all([api(`/applications?${p}`), api('/applications/stats')]);
      setItems(list); setStats(s); setError('');
    } catch (e) { setError(e.message); } finally { setLoading(false); }
  }, [status, q]);

  useEffect(() => { const t = setTimeout(load, 250); return () => clearTimeout(t); }, [load]);

  const reset = () => { setForm(EMPTY); setEditId(null); };
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setSaving(true);
    try {
      await api(editId ? `/applications/${editId}` : '/applications', { method: editId ? 'PUT' : 'POST', body: form });
      reset(); await load();
    } catch (err) { setError(err.message); } finally { setSaving(false); }
  }

  async function remove(id) {
    if (!window.confirm('Delete this application?')) return;
    try { await api(`/applications/${id}`, { method: 'DELETE' }); if (editId === id) reset(); await load(); }
    catch (err) { setError(err.message); }
  }

  async function move(item, next) {
    try { await api(`/applications/${item._id}`, { method: 'PUT', body: { status: next } }); await load(); }
    catch (err) { setError(err.message); }
  }

  function edit(item) {
    setEditId(item._id);
    setForm({ company: item.company, role: item.role, status: item.status, location: item.location || '', link: item.link || '', notes: item.notes || '' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <main className="wrap">
      <header>
        <h1>JobTrack</h1>
        <p>Keep every application, interview and offer in one place.</p>
      </header>

      <section className="stats" aria-label="Summary">
        {['total', ...STATUSES].map((k) => (
          <button key={k} className={`stat ${k.toLowerCase()} ${status === (k === 'total' ? '' : k) ? 'on' : ''}`} onClick={() => setStatus(k === 'total' ? '' : k)}>
            <b>{stats[k] ?? 0}</b><span>{k === 'total' ? 'All' : k}</span>
          </button>
        ))}
      </section>

      {error && <div className="error" role="alert">{error}<button onClick={() => setError('')} aria-label="Dismiss">×</button></div>}

      <form onSubmit={submit} className="form">
        <h2>{editId ? 'Edit application' : 'Add application'}</h2>
        <div className="grid">
          <label>Company *<input value={form.company} onChange={set('company')} maxLength={100} required /></label>
          <label>Role *<input value={form.role} onChange={set('role')} maxLength={100} required /></label>
          <label>Status<select value={form.status} onChange={set('status')}>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select></label>
          <label>Location<input value={form.location} onChange={set('location')} maxLength={100} /></label>
          <label className="wide">Job link<input type="url" placeholder="https://" value={form.link} onChange={set('link')} /></label>
          <label className="wide">Notes<textarea rows={2} value={form.notes} onChange={set('notes')} maxLength={1000} /></label>
        </div>
        <div className="row">
          <button className="primary" disabled={saving}>{saving ? 'Saving…' : editId ? 'Save changes' : 'Add application'}</button>
          {editId && <button type="button" onClick={reset}>Cancel</button>}
        </div>
      </form>

      <div className="search">
        <input type="search" placeholder="Search company or role" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search" />
      </div>

      {loading ? <p className="empty">Loading…</p> : items.length === 0 ? (
        <p className="empty">{status || q ? 'No applications match these filters.' : 'No applications yet. Add your first one above.'}</p>
      ) : (
        <ul className="list">
          {items.map((it) => (
            <li key={it._id} className={`card ${it.status.toLowerCase()}`}>
              <div className="top">
                <div>
                  <h3>{it.role}</h3>
                  <p className="co">{it.link ? <a href={it.link} target="_blank" rel="noreferrer">{it.company}</a> : it.company}{it.location && `, ${it.location}`}</p>
                </div>
                <select value={it.status} onChange={(e) => move(it, e.target.value)} aria-label={`Status for ${it.role}`}>
                  {STATUSES.map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
              {it.notes && <p className="notes">{it.notes}</p>}
              <div className="row foot">
                <small>Applied {fmt(it.appliedOn)}</small>
                <span><button onClick={() => edit(it)}>Edit</button><button className="danger" onClick={() => remove(it._id)}>Delete</button></span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
