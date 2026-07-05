import { ImageResponse } from 'next/og';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'İbrahim Hulusi Oflaz';

export default async function OpenGraphImage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  let name = 'İbrahim Hulusi Oflaz';
  let title = locale === 'tr' ? 'Yazılım Geliştirici' : 'Software Developer';
  try {
    const { getSettings, pick, pickLocalized } = await import('@/lib/settings');
    const s = await getSettings();
    name = pick(s, 'personal.name', name);
    title = pickLocalized(s, 'personal.title', locale, title);
  } catch {
    // build sırasında DB yoksa varsayılanlarla devam
  }

  const green = '#00ff41';
  const dim = '#1e7a34';
  const mid = '#3fcf62';

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#010401',
          fontFamily: 'monospace'
        }}
      >
        {/* Terminal penceresi */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            width: 1000,
            height: 460,
            border: `3px solid ${dim}`,
            background: '#03140a'
          }}
        >
          {/* Başlık çubuğu */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '14px 22px',
              borderBottom: `3px solid ${dim}`,
              background: '#010401'
            }}
          >
            <div style={{ width: 16, height: 16, background: '#0b3d1c' }} />
            <div style={{ width: 16, height: 16, background: mid }} />
            <div style={{ width: 16, height: 16, background: green }} />
            <div style={{ color: mid, fontSize: 26, marginLeft: 12 }}>
              ihoflaz@web: ~
            </div>
          </div>

          {/* İçerik */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              padding: '40px 48px',
              gap: 18
            }}
          >
            <div style={{ display: 'flex', fontSize: 30, color: mid }}>
              <span style={{ color: dim }}>ihoflaz@web:~$&nbsp;</span>
              <span style={{ color: '#b6ffc6' }}>whoami</span>
            </div>
            <div
              style={{
                fontSize: 72,
                fontWeight: 700,
                color: green,
                textShadow: `0 0 18px ${green}`
              }}
            >
              {name}
            </div>
            <div style={{ display: 'flex', fontSize: 34, color: mid }}>
              <span style={{ color: dim }}>#&nbsp;</span>
              {title}
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                fontSize: 30,
                color: mid,
                marginTop: 14
              }}
            >
              <span style={{ color: dim }}>ihoflaz@web:~$&nbsp;</span>
              <div style={{ width: 18, height: 34, background: green }} />
            </div>
          </div>
        </div>
      </div>
    ),
    size
  );
}
