import React, { useEffect, useState } from 'react'

const API = import.meta.env.VITE_API_URL || 'http://localhost:8081/api/issues'
const PRIORITIES = ['LOW', 'MEDIUM', 'HIGH']
const STATUSES = ['OPEN', 'IN_PROGRESS', 'RESOLVED']

export default function App() {
  const [rows, setRows] = useState([])
  const [title, setTitle] = useState('')
  const [desc, setDesc] = useState('')
  const [priority, setPriority] = useState('MEDIUM')
  const [status, setStatus] = useState('OPEN')
  const [busy, setBusy] = useState(false)

  // editing state
  const [editingId, setEditingId] = useState(null)
  const [edit, setEdit] = useState({ title: '', description: '', priority: 'MEDIUM', status: 'OPEN' })

  async function load() {
    const r = await fetch(`${API}?page=0&size=100`)
    const j = await r.json()
    setRows(j.content || [])
  }
  useEffect(() => { load() }, [])

  async function add() {
    if (!title.trim()) return
    setBusy(true)
    try {
      await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description: desc, status, priority })
      })
      setTitle(''); setDesc(''); setPriority('MEDIUM'); setStatus('OPEN')
      await load()
    } finally { setBusy(false) }
  }

  function beginEdit(row) {
    setEditingId(row.id)
    setEdit({
      title: row.title ?? '',
      description: row.description ?? '',
      priority: row.priority ?? 'MEDIUM',
      status: row.status ?? 'OPEN'
    })
  }
  function cancelEdit() {
    setEditingId(null)
  }
  async function saveEdit(id) {
    setBusy(true)
    try {
      await fetch(`${API}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(edit)
      })
      setEditingId(null)
      await load()
    } finally { setBusy(false) }
  }

  async function markResolved(row) {
    const payload = {
      title: row.title,
      description: row.description,
      priority: row.priority,
      status: 'RESOLVED'
    }
    setBusy(true)
    try {
      await fetch(`${API}/${row.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })
      await load()
    } finally { setBusy(false) }
  }

  async function remove(id) {
    if (!confirm('Delete this issue?')) return
    setBusy(true)
    try {
      await fetch(`${API}/${id}`, { method: 'DELETE' })
      await load()
    } finally { setBusy(false) }
  }

  const cell = { padding: '8px 6px', borderTop: '1px solid #eee' }
  const button = { padding: '6px 10px', border: '1px solid #ddd', background: '#fafafa', cursor: 'pointer' }
  const small = { ...button, fontSize: 12, marginRight: 6 }

  return (
    <div style={{ maxWidth: 1100, margin: '40px auto', fontFamily: 'Inter, system-ui' }}>
      <h1>Issue Tracker Lite</h1>

      {/* Create row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr 160px 180px 100px', gap: 8, alignItems: 'center' }}>
        <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
        <input placeholder="Description" value={desc} onChange={e => setDesc(e.target.value)} />
        <select value={priority} onChange={e => setPriority(e.target.value)}>
          {PRIORITIES.map(p => <option key={p} value={p}>{p}</option>)}
        </select>
        <select value={status} onChange={e => setStatus(e.target.value)}>
          {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        <button style={button} onClick={add} disabled={!title.trim() || busy}>{busy ? 'Adding…' : 'Add'}</button>
      </div>

      {/* Table */}
      <table style={{ width: '100%', marginTop: 18, borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th align="left">ID</th>
            <th align="left">Title</th>
            <th align="left">Description</th>
            <th align="left">Status</th>
            <th align="left">Priority</th>
            <th align="left" style={{ width: 280 }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(row => {
            const isEdit = editingId === row.id
            return (
              <tr key={row.id}>
                <td style={cell}>{row.id}</td>

                <td style={cell}>
                  {isEdit
                    ? <input value={edit.title} onChange={e => setEdit({ ...edit, title: e.target.value })} />
                    : row.title}
                </td>

                <td style={cell}>
                  {isEdit
                    ? <input value={edit.description} onChange={e => setEdit({ ...edit, description: e.target.value })} />
                    : (row.description ?? '')}
                </td>

                <td style={cell}>
                  {isEdit
                    ? <select value={edit.status} onChange={e => setEdit({ ...edit, status: e.target.value })}>
                        {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    : row.status}
                </td>

                <td style={cell}>
                  {isEdit
                    ? <select value={edit.priority} onChange={e => setEdit({ ...edit, priority: e.target.value })}>
                        {PRIORITIES.map(p => <option key={p} value={p}>{p}</option>)}
                      </select>
                    : row.priority}
                </td>

                <td style={cell}>
                  {isEdit ? (
                    <>
                      <button style={small} onClick={() => saveEdit(row.id)} disabled={busy}>Save</button>
                      <button style={small} onClick={cancelEdit} disabled={busy}>Cancel</button>
                    </>
                  ) : (
                    <>
                      <button style={small} onClick={() => beginEdit(row)} disabled={busy}>Edit</button>
                      <button style={small} onClick={() => markResolved(row)} disabled={busy || row.status === 'RESOLVED'}>
                        Mark Resolved
                      </button>
                      <button style={small} onClick={() => remove(row.id)} disabled={busy}>Delete</button>
                    </>
                  )}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
