'use client';

import { useCallback, useEffect, useState } from 'react';
import { Eye, EyeOff, Pencil, Plus, Trash2, X } from 'lucide-react';

export interface FieldDef {
  name: string;
  label: string;
  type: 'text' | 'textarea' | 'checkbox' | 'number' | 'select' | 'tags';
  options?: { value: string; label: string }[];
  placeholder?: string;
  half?: boolean;
  hint?: string;
}

type Item = Record<string, any> & { id: number };

function toFormValue(field: FieldDef, raw: any): any {
  if (field.type === 'tags') {
    try {
      const arr = JSON.parse(raw ?? '[]');
      return Array.isArray(arr) ? arr.join(', ') : '';
    } catch {
      return '';
    }
  }
  if (field.type === 'checkbox') return Boolean(raw);
  if (raw === null || raw === undefined) return '';
  return raw;
}

function toPayloadValue(field: FieldDef, value: any): any {
  switch (field.type) {
    case 'tags':
      return String(value)
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
    case 'number': {
      const n = parseInt(String(value), 10);
      return Number.isNaN(n) ? 0 : n;
    }
    case 'checkbox':
      return Boolean(value);
    default: {
      const s = String(value ?? '').trim();
      return s === '' ? null : s;
    }
  }
}

export default function ResourceManager({
  resource,
  title,
  fields,
  listColumns,
  requiredFields = []
}: {
  resource: string;
  title: string;
  fields: FieldDef[];
  listColumns: { name: string; label: string }[];
  requiredFields?: string[];
}) {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Item | 'new' | null>(null);
  const [form, setForm] = useState<Record<string, any>>({});
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    const res = await fetch(`/api/admin/${resource}`);
    if (res.ok) setItems(await res.json());
    setLoading(false);
  }, [resource]);

  useEffect(() => {
    load();
  }, [load]);

  function openEditor(item: Item | 'new') {
    setError('');
    setEditing(item);
    const values: Record<string, any> = {};
    for (const f of fields) {
      values[f.name] =
        item === 'new'
          ? f.type === 'checkbox'
            ? f.name === 'visible'
            : f.type === 'number'
              ? items.length
              : ''
          : toFormValue(f, item[f.name]);
    }
    setForm(values);
  }

  async function save() {
    setError('');
    for (const rf of requiredFields) {
      const field = fields.find((f) => f.name === rf);
      if (field && String(form[rf] ?? '').trim() === '') {
        setError(`"${field.label}" alanı zorunlu`);
        return;
      }
    }

    setSaving(true);
    const payload: Record<string, any> = {};
    for (const f of fields) payload[f.name] = toPayloadValue(f, form[f.name]);
    // Zorunlu string alanlar null olmasın
    for (const rf of requiredFields) {
      if (payload[rf] === null) payload[rf] = '';
    }

    const isNew = editing === 'new';
    const url = isNew
      ? `/api/admin/${resource}`
      : `/api/admin/${resource}/${(editing as Item).id}`;
    const res = await fetch(url, {
      method: isNew ? 'POST' : 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    setSaving(false);

    if (res.ok) {
      setEditing(null);
      load();
    } else {
      const data = await res.json().catch(() => null);
      setError(data?.error ?? 'Kaydedilemedi');
    }
  }

  async function remove(item: Item) {
    if (!window.confirm('Bu kaydı silmek istediğine emin misin?')) return;
    const res = await fetch(`/api/admin/${resource}/${item.id}`, { method: 'DELETE' });
    if (res.ok) load();
  }

  async function toggleVisible(item: Item) {
    await fetch(`/api/admin/${resource}/${item.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ visible: !item.visible })
    });
    load();
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold text-white">{title}</h1>
        <button
          type="button"
          onClick={() => openEditor('new')}
          className="focus-ring flex items-center gap-2 rounded-lg bg-gradient-to-r from-aurora-cyan to-aurora-violet px-4 py-2 text-sm font-semibold text-void"
        >
          <Plus size={16} /> Yeni Ekle
        </button>
      </div>

      {loading ? (
        <p className="text-slate-500">Yükleniyor…</p>
      ) : items.length === 0 ? (
        <p className="text-slate-500">Henüz kayıt yok.</p>
      ) : (
        <div className="glass overflow-x-auto rounded-xl">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-b border-line text-xs uppercase tracking-wider text-slate-500">
                {listColumns.map((c) => (
                  <th key={c.name} className="px-4 py-3 font-medium">
                    {c.label}
                  </th>
                ))}
                <th className="px-4 py-3 text-right font-medium">İşlem</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id} className="border-b border-line/50 last:border-0">
                  {listColumns.map((c) => (
                    <td key={c.name} className="max-w-[260px] truncate px-4 py-3 text-slate-300">
                      {typeof item[c.name] === 'boolean'
                        ? item[c.name]
                          ? '✓'
                          : '—'
                        : String(item[c.name] ?? '—')}
                    </td>
                  ))}
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1.5">
                      {'visible' in item && (
                        <button
                          type="button"
                          onClick={() => toggleVisible(item)}
                          title={item.visible ? 'Gizle' : 'Göster'}
                          className="focus-ring rounded p-1.5 text-slate-400 hover:bg-surface hover:text-white"
                        >
                          {item.visible ? <Eye size={15} /> : <EyeOff size={15} />}
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => openEditor(item)}
                        title="Düzenle"
                        className="focus-ring rounded p-1.5 text-slate-400 hover:bg-surface hover:text-aurora-cyan"
                      >
                        <Pencil size={15} />
                      </button>
                      <button
                        type="button"
                        onClick={() => remove(item)}
                        title="Sil"
                        className="focus-ring rounded p-1.5 text-slate-400 hover:bg-surface hover:text-rose-400"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Düzenleme çekmecesi */}
      {editing !== null && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-sm sm:p-8"
          onClick={(e) => {
            if (e.target === e.currentTarget) setEditing(null);
          }}
        >
          <div className="glass w-full max-w-2xl rounded-2xl bg-card p-6">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold text-white">
                {editing === 'new' ? 'Yeni Kayıt' : 'Kaydı Düzenle'}
              </h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="focus-ring rounded p-1 text-slate-400 hover:text-white"
                aria-label="Kapat"
              >
                <X size={18} />
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {fields.map((f) => (
                <label
                  key={f.name}
                  className={`block ${f.half ? '' : 'sm:col-span-2'}`}
                >
                  <span className="mb-1 block text-xs font-medium text-slate-400">
                    {f.label}
                    {requiredFields.includes(f.name) && (
                      <span className="text-rose-400"> *</span>
                    )}
                  </span>

                  {f.type === 'textarea' ? (
                    <textarea
                      rows={3}
                      value={form[f.name] ?? ''}
                      placeholder={f.placeholder}
                      onChange={(e) => setForm({ ...form, [f.name]: e.target.value })}
                      className="focus-ring w-full rounded-lg border border-line bg-surface px-3 py-2 text-sm text-white"
                    />
                  ) : f.type === 'checkbox' ? (
                    <span className="flex h-9 items-center">
                      <input
                        type="checkbox"
                        checked={Boolean(form[f.name])}
                        onChange={(e) => setForm({ ...form, [f.name]: e.target.checked })}
                        className="h-4 w-4 accent-cyan-400"
                      />
                    </span>
                  ) : f.type === 'select' ? (
                    <select
                      value={form[f.name] ?? ''}
                      onChange={(e) => setForm({ ...form, [f.name]: e.target.value })}
                      className="focus-ring w-full rounded-lg border border-line bg-surface px-3 py-2 text-sm text-white"
                    >
                      <option value="">Seçin…</option>
                      {f.options?.map((o) => (
                        <option key={o.value} value={o.value}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type={f.type === 'number' ? 'number' : 'text'}
                      value={form[f.name] ?? ''}
                      placeholder={f.placeholder}
                      onChange={(e) => setForm({ ...form, [f.name]: e.target.value })}
                      className="focus-ring w-full rounded-lg border border-line bg-surface px-3 py-2 text-sm text-white"
                    />
                  )}

                  {f.hint && <span className="mt-1 block text-[11px] text-slate-500">{f.hint}</span>}
                </label>
              ))}
            </div>

            {error && <p className="mt-4 text-sm text-rose-400">{error}</p>}

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="focus-ring rounded-lg border border-line px-4 py-2 text-sm text-slate-300 hover:text-white"
              >
                Vazgeç
              </button>
              <button
                type="button"
                onClick={save}
                disabled={saving}
                className="focus-ring rounded-lg bg-gradient-to-r from-aurora-cyan to-aurora-violet px-5 py-2 text-sm font-semibold text-void disabled:opacity-50"
              >
                {saving ? 'Kaydediliyor…' : 'Kaydet'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
