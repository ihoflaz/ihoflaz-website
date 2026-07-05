'use client';

import { useEffect, useState } from 'react';
import { Check, Loader2 } from 'lucide-react';

interface SettingField {
  key: string;
  label: string;
  type?: 'text' | 'textarea' | 'password';
  hint?: string;
  half?: boolean;
}

interface SettingGroup {
  title: string;
  description?: string;
  fields: SettingField[];
}

const groups: SettingGroup[] = [
  {
    title: 'Kişisel Bilgiler',
    fields: [
      { key: 'personal.name', label: 'Ad Soyad', half: true },
      { key: 'personal.email', label: 'E-posta', half: true },
      { key: 'personal.titleTr', label: 'Unvan (TR)', half: true },
      { key: 'personal.titleEn', label: 'Unvan (EN)', half: true },
      { key: 'personal.phone', label: 'Telefon', half: true },
      { key: 'personal.github', label: 'GitHub Kullanıcı Adı', half: true },
      { key: 'personal.locationTr', label: 'Konum (TR)', half: true },
      { key: 'personal.locationEn', label: 'Konum (EN)', half: true },
      { key: 'personal.linkedin', label: 'LinkedIn Kullanıcı Adı', half: true }
    ]
  },
  {
    title: 'Hero & Hakkımda',
    fields: [
      { key: 'hero.taglineTr', label: 'Hero Sloganı (TR)', type: 'textarea' },
      { key: 'hero.taglineEn', label: 'Hero Sloganı (EN)', type: 'textarea' },
      { key: 'about.bioTr', label: 'Hakkımda Metni (TR)', type: 'textarea' },
      { key: 'about.bioEn', label: 'Hakkımda Metni (EN)', type: 'textarea' },
      {
        key: 'about.languages',
        label: 'Diller (JSON)',
        type: 'textarea',
        hint: 'Örnek: [{"tr":"Türkçe","en":"Turkish","levelTr":"Ana Dil","levelEn":"Native"}]'
      }
    ]
  },
  {
    title: 'Eğitim',
    fields: [
      { key: 'education.university', label: 'Üniversite', half: true },
      { key: 'education.date', label: 'Tarih Aralığı', half: true },
      { key: 'education.degreeTr', label: 'Bölüm (TR)', half: true },
      { key: 'education.degreeEn', label: 'Bölüm (EN)', half: true }
    ]
  },
  {
    title: 'SEO',
    description: 'Arama motoru başlık ve açıklamaları. Değişiklikler anında yayına yansır.',
    fields: [
      { key: 'seo.siteUrl', label: 'Site URL', hint: 'https://ihoflaz.com' },
      { key: 'seo.titleTr', label: 'Meta Başlık (TR)', half: true },
      { key: 'seo.titleEn', label: 'Meta Başlık (EN)', half: true },
      { key: 'seo.descTr', label: 'Meta Açıklama (TR)', type: 'textarea' },
      { key: 'seo.descEn', label: 'Meta Açıklama (EN)', type: 'textarea' },
      { key: 'seo.keywords', label: 'Anahtar Kelimeler', type: 'textarea', hint: 'Virgülle ayır' },
      { key: 'seo.ogImage', label: 'OG Görsel URL (opsiyonel)', hint: 'Boşsa otomatik oluşturulur' }
    ]
  },
  {
    title: 'Analitik & İzleme Kodları',
    description:
      'Yalnızca ID gir; script kodları otomatik enjekte edilir. Boş bırakılan sistemler yüklenmez.',
    fields: [
      { key: 'analytics.gaId', label: 'Google Analytics 4 ID', hint: 'G-XXXXXXXXXX', half: true },
      { key: 'analytics.gtmId', label: 'Google Tag Manager ID', hint: 'GTM-XXXXXXX', half: true },
      { key: 'analytics.metaPixelId', label: 'Meta (Facebook) Pixel ID', hint: 'Sadece rakam', half: true },
      { key: 'analytics.yandexMetricaId', label: 'Yandex Metrica ID', hint: 'Sadece rakam', half: true },
      { key: 'analytics.hotjarId', label: 'Hotjar ID', half: true },
      { key: 'analytics.clarityId', label: 'Microsoft Clarity ID', half: true }
    ]
  },
  {
    title: 'Site Doğrulama Kodları',
    description: 'Search Console ve benzeri araçların meta doğrulama içerikleri.',
    fields: [
      { key: 'verify.google', label: 'Google Search Console', hint: 'content değeri', half: true },
      { key: 'verify.bing', label: 'Bing Webmaster', hint: 'msvalidate.01 değeri', half: true },
      { key: 'verify.yandex', label: 'Yandex Webmaster', half: true }
    ]
  },
  {
    title: 'GitHub Entegrasyonu',
    description: 'Repolar 1 saat önbelleklenerek GitHub API üzerinden çekilir.',
    fields: [
      { key: 'github.username', label: 'Kullanıcı Adı', half: true },
      {
        key: 'github.token',
        label: 'API Token (opsiyonel)',
        type: 'password',
        hint: 'Rate limit artırmak için fine-grained token',
        half: true
      },
      { key: 'github.repoCount', label: 'Gösterilecek Repo Sayısı', hint: '1-24', half: true },
      { key: 'github.excludeForks', label: "Fork'ları Gizle", hint: '1 = gizle, 0 = göster', half: true }
    ]
  }
];

export default function SettingsForm() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  // Şifre değiştirme
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [pwMsg, setPwMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [pwSaving, setPwSaving] = useState(false);

  useEffect(() => {
    fetch('/api/admin/settings')
      .then((r) => (r.ok ? r.json() : {}))
      .then((data) => {
        setValues(data);
        setLoading(false);
      });
  }, []);

  async function save() {
    setSaving(true);
    setError('');
    setSaved(false);
    const res = await fetch('/api/admin/settings', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(values)
    });
    setSaving(false);
    if (res.ok) {
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } else {
      setError('Kaydedilemedi, tekrar dene.');
    }
  }

  async function changePassword() {
    setPwMsg(null);
    setPwSaving(true);
    const res = await fetch('/api/admin/password', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ currentPassword, newPassword })
    });
    setPwSaving(false);
    const data = await res.json().catch(() => null);
    if (res.ok) {
      setPwMsg({ ok: true, text: 'Şifre güncellendi.' });
      setCurrentPassword('');
      setNewPassword('');
    } else {
      setPwMsg({ ok: false, text: data?.error ?? 'Şifre değiştirilemedi' });
    }
  }

  if (loading) return <p className="text-slate-500">Yükleniyor…</p>;

  return (
    <div className="max-w-3xl">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold text-white">Ayarlar</h1>
        <button
          type="button"
          onClick={save}
          disabled={saving}
          className="focus-ring flex items-center gap-2 rounded-lg bg-gradient-to-r from-aurora-cyan to-aurora-violet px-5 py-2 text-sm font-semibold text-void disabled:opacity-50"
        >
          {saving ? <Loader2 size={15} className="animate-spin" /> : saved ? <Check size={15} /> : null}
          {saving ? 'Kaydediliyor…' : saved ? 'Kaydedildi' : 'Tümünü Kaydet'}
        </button>
      </div>

      {error && <p className="mb-4 text-sm text-rose-400">{error}</p>}

      <div className="space-y-6">
        {groups.map((group) => (
          <section key={group.title} className="glass rounded-2xl p-6">
            <h2 className="font-display text-base font-semibold text-white">{group.title}</h2>
            {group.description && (
              <p className="mt-1 text-xs text-slate-500">{group.description}</p>
            )}
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {group.fields.map((f) => (
                <label key={f.key} className={`block ${f.half ? '' : 'sm:col-span-2'}`}>
                  <span className="mb-1 block text-xs font-medium text-slate-400">{f.label}</span>
                  {f.type === 'textarea' ? (
                    <textarea
                      rows={3}
                      value={values[f.key] ?? ''}
                      onChange={(e) => setValues({ ...values, [f.key]: e.target.value })}
                      className="focus-ring w-full rounded-lg border border-line bg-surface px-3 py-2 text-sm text-white"
                    />
                  ) : (
                    <input
                      type={f.type === 'password' ? 'password' : 'text'}
                      value={values[f.key] ?? ''}
                      onChange={(e) => setValues({ ...values, [f.key]: e.target.value })}
                      className="focus-ring w-full rounded-lg border border-line bg-surface px-3 py-2 text-sm text-white"
                    />
                  )}
                  {f.hint && <span className="mt-1 block text-[11px] text-slate-500">{f.hint}</span>}
                </label>
              ))}
            </div>
          </section>
        ))}

        {/* Şifre değiştirme */}
        <section className="glass rounded-2xl p-6">
          <h2 className="font-display text-base font-semibold text-white">Şifre Değiştir</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-xs font-medium text-slate-400">Mevcut Şifre</span>
              <input
                type="password"
                value={currentPassword}
                autoComplete="current-password"
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="focus-ring w-full rounded-lg border border-line bg-surface px-3 py-2 text-sm text-white"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-medium text-slate-400">
                Yeni Şifre (en az 8 karakter)
              </span>
              <input
                type="password"
                value={newPassword}
                autoComplete="new-password"
                onChange={(e) => setNewPassword(e.target.value)}
                className="focus-ring w-full rounded-lg border border-line bg-surface px-3 py-2 text-sm text-white"
              />
            </label>
          </div>
          {pwMsg && (
            <p className={`mt-3 text-sm ${pwMsg.ok ? 'text-emerald-400' : 'text-rose-400'}`}>
              {pwMsg.text}
            </p>
          )}
          <button
            type="button"
            onClick={changePassword}
            disabled={pwSaving || !currentPassword || newPassword.length < 8}
            className="focus-ring mt-4 rounded-lg border border-line px-4 py-2 text-sm text-slate-200 transition-colors hover:border-aurora-cyan/60 hover:text-white disabled:opacity-40"
          >
            {pwSaving ? 'Güncelleniyor…' : 'Şifreyi Güncelle'}
          </button>
        </section>
      </div>
    </div>
  );
}
