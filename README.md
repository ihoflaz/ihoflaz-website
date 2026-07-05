# ihoflaz.com — Kişisel Portfolyo

Next.js 15 (App Router) ile geliştirilmiş, tam sayfa 3D animasyonlu, iki dilli (TR/EN),
admin panelli ve SEO odaklı kişisel portfolyo sitesi.

## Özellikler

- **3D arka plan** — React Three Fiber: yıldız alanı, scroll'a tepki veren blob ve halkalar.
  Sayfa etkileşime geçtikten sonra tembel yüklenir (LCP etkilenmez), `prefers-reduced-motion`
  tercihinde statik gradyana düşer, mobilde otomatik düşük kalite moduna geçer.
- **İki dil** — next-intl ile `/tr` ve `/en`; içerikler veritabanında iki dilli tutulur.
- **Admin paneli** — `/admin` altında tüm içerik (projeler, deneyimler, yetenekler, siteler,
  kişisel bilgiler, SEO metinleri) düzenlenebilir.
- **İzleme entegrasyonları** — GA4, GTM, Meta Pixel, Yandex Metrica, Hotjar, MS Clarity
  ID'leri panelden girilir; girildiği anda siteye enjekte edilir. Google/Bing/Yandex site
  doğrulama meta etiketleri de panelden yönetilir.
- **GitHub vitrini** — Repolar GitHub API'den çekilir (1 saat önbellek), yıldıza göre sıralanır.
- **SEO** — hreflang alternates, canonical, Open Graph (otomatik OG görseli), JSON-LD
  (Person + WebSite), sitemap.xml, robots.txt, meta doğrulama etiketleri.
- **Veritabanı** — SQLite + Prisma (tek dosya, Docker volume'da; harici DB servisi gerekmez).

## Lokal Geliştirme

```bash
cp .env.example .env      # değerleri düzenle
npm install
npx prisma db push        # şemayı uygula
npm run db:seed           # örnek içerik + admin kullanıcı
npm run dev               # http://localhost:3003
```

Admin: `http://localhost:3003/admin` — giriş bilgileri `.env` içindeki
`ADMIN_EMAIL` / `ADMIN_PASSWORD` (seed yalnızca ilk çalıştırmada kullanıcı oluşturur).

## Sunucuya Kurulum (Docker + nginx)

### 1. Projeyi sunucuya kopyala

```bash
rsync -av --exclude node_modules --exclude .next --exclude prisma/dev.db \
  ./ kullanici@sunucu:/opt/ihoflaz-website/
```

### 2. .env hazırla

```bash
cd /opt/ihoflaz-website
cp .env.example .env
nano .env
```

Zorunlu değerler:

| Değişken | Açıklama |
| --- | --- |
| `AUTH_SECRET` | `openssl rand -hex 32` çıktısı |
| `ADMIN_PASSWORD` | Güçlü bir panel şifresi |
| `HOST_PORT` | nginx'in yönleneceği port (varsayılan **3007**) |
| `NEXT_PUBLIC_SITE_URL` | `https://ihoflaz.com` |

> Boş bir portu kontrol etmek için: `ss -tlnp | grep :3007`

### 3. Başlat

```bash
docker compose up -d --build
curl http://127.0.0.1:3007/tr   # 200 dönmeli
```

Konteyner yalnızca `127.0.0.1`'e bağlanır; dış dünyaya sadece nginx üzerinden açılır.
SQLite verisi `ihoflaz-data` adlı Docker volume'unda kalıcıdır; imaj güncellemelerinde silinmez.

### 4. nginx + SSL

```bash
sudo cp deploy/nginx-ihoflaz.com.conf /etc/nginx/sites-available/ihoflaz.com
sudo ln -s /etc/nginx/sites-available/ihoflaz.com /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d ihoflaz.com -d www.ihoflaz.com
```

`HOST_PORT`'u değiştirdiysen nginx dosyasındaki `upstream` portunu da güncelle.

### Güncelleme

```bash
cd /opt/ihoflaz-website
git pull   # veya rsync
docker compose up -d --build
```

### Yedekleme

```bash
docker run --rm -v ihoflaz-website_ihoflaz-data:/data -v $(pwd):/backup alpine \
  cp /data/prod.db /backup/prod-$(date +%F).db
```

## Notlar

- **HTTPS'siz test:** nginx/SSL kurulmadan `http://SUNUCU_IP:3007` üzerinden panele
  girmek istersen `.env` içine `COOKIE_SECURE=0` ekleyip yeniden başlat
  (oturum çerezi normalde yalnızca HTTPS'te çalışır). SSL kurulunca satırı kaldır.
- **Şifre değiştirme:** Panel → Ayarlar → Şifre Değiştir. `.env`'deki `ADMIN_PASSWORD`
  yalnızca ilk kullanıcı oluşturulurken kullanılır.
- **İçerik güncelleme:** Panelden yapılan her değişiklik önbelleği otomatik temizler;
  ayrıca sayfalar 5 dakikalık ISR ile tazelenir.
