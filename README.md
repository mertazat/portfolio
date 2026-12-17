# Kişisel Portfolyo Sitesi

Next.js 16 · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide

Türkçe/İngilizce, açık/koyu temalı, Vercel'e hazır kişisel portfolyo.

---

## 1. Proje mimarisi

```
src/
├── content/
│   ├── profile.ts        ← TÜM KİŞİSEL BİLGİLER (tek merkezi dosya)
│   └── types.ts          ← içerik tipleri
├── i18n/
│   ├── config.ts         ← diller (tr, en)
│   └── dictionaries.ts   ← arayüz metinleri (butonlar, başlıklar)
├── app/
│   ├── [locale]/         ← /tr ve /en sayfaları (statik üretilir)
│   │   ├── layout.tsx    ← SEO metadata, hreflang, tema, fontlar
│   │   ├── page.tsx      ← bölümlerin sırası
│   │   └── opengraph-image.tsx ← otomatik paylaşım görseli
│   ├── api/assistant/    ← AI asistan uç noktası
│   ├── sitemap.ts, robots.ts, icon.svg
├── components/
│   ├── sections/         ← Hero, About, Experience, Projects, Skills, Education, Certifications, Contact
│   ├── layout/           ← Navbar, Footer, tema ve dil düğmeleri
│   ├── ui/               ← Section, Reveal (animasyon), Badge, Button, SpotlightCard
│   └── assistant/        ← asistan sohbet penceresi
├── lib/assistant/        ← asistan altyapısı (bilgi tabanı, arama, sağlayıcılar)
└── proxy.ts              ← "/" adresini tarayıcı diline göre /tr veya /en'e yönlendirir
public/
├── cv/                   ← cv-tr.pdf, cv-en.pdf
└── images/               ← profile.jpg
```

**Veri akışı:** `profile.ts` → bölüm bileşenleri (sayfa) ve → `lib/assistant/knowledge.ts` (asistanın bilgi tabanı). Bilgiyi tek yerde güncellersiniz; hem site hem asistan güncellenir.

---

## 2. Kurulum (bilgisayarınızda)

Gereken: [Node.js 20.9 veya üstü](https://nodejs.org) (LTS sürümünü indirin).

```bash
# 1. Klasöre girin
cd portfolio

# 2. Bağımlılıkları kurun
npm install

# 3. Ortam değişkenlerini kopyalayın
cp .env.example .env.local        # Windows: copy .env.example .env.local

# 4. Geliştirme sunucusunu başlatın
npm run dev
```

Tarayıcıda **http://localhost:3000** adresini açın. Dosyaları kaydettikçe sayfa anında yenilenir.

---

## 3. Bilgilerinizi girme

1. `src/content/profile.ts` dosyasını açın.
2. `[Doldurun: …]` / `[Fill in: …]` yazan alanları kendi bilgilerinizle değiştirin (her alanın Türkçe ve İngilizcesi var).
3. Kalan boş alanları görmek için:
   ```bash
   npm run check:content
   ```
4. **Fotoğraf:** `public/images/profile.jpg` olarak ekleyin, `profile.ts` içinde `photo` satırının başındaki `//` işaretini kaldırın. Fotoğraf yokken baş harfleriniz gösterilir.
5. **CV:** `public/cv/cv-tr.pdf` ve `public/cv/cv-en.pdf` dosyalarını ekleyin. Her dilde ilgili CV indirilir.
6. **Tarihler:** `start: "2025-07"` biçiminde. Devam eden işlerde `end` yazmayın, "Günümüz" görünür.
7. **Proje kartları:** `metrics` alanına ölçülebilir sonuçlar ekleyin (örn. `{ value: "%94", label: { tr: "Doğruluk", en: "Accuracy" } }`). Bunlar kartta büyük puntoyla öne çıkar. `links` alanına GitHub/demo bağlantıları ekleyin.

Opsiyonel bir alanı silerseniz ilgili arayüz parçası otomatik gizlenir.

---

## 4. Vercel'de yayınlama

**a) GitHub'a yükleyin**
```bash
git init
git add .
git commit -m "Portfolyo ilk sürüm"
git branch -M main
git remote add origin https://github.com/KULLANICI_ADINIZ/portfolio.git
git push -u origin main
```
(Önce GitHub'da `portfolio` adında boş bir depo oluşturun.)

**b) Vercel'e bağlayın**
1. [vercel.com](https://vercel.com) → GitHub hesabınızla giriş yapın.
2. **Add New → Project** → `portfolio` deposunu seçip **Import**.
3. Framework otomatik "Next.js" seçilir; ayarları değiştirmeyin.
4. **Environment Variables** kısmına ekleyin:
   - `NEXT_PUBLIC_SITE_URL` = `https://SİTENİZİN-ADRESİ.vercel.app` (ilk yayından sonra öğrenip güncelleyebilirsiniz)
   - `NEXT_PUBLIC_ASSISTANT_ENABLED` = `false`
5. **Deploy**. 1–2 dakikada siteniz yayında.

Bundan sonra GitHub'a her `git push` yaptığınızda Vercel siteyi otomatik günceller.

**c) Kendi alan adınız (opsiyonel):** Vercel → Project → Settings → Domains → alan adınızı ekleyip gösterilen DNS kayıtlarını alan adı sağlayıcınıza girin. Sonra `NEXT_PUBLIC_SITE_URL` değerini yeni adresle güncelleyip yeniden deploy edin.

**d) Google'a bildirin (opsiyonel):** [Google Search Console](https://search.google.com/search-console)'a sitenizi ekleyip `https://SİTENİZ/sitemap.xml` adresini gönderin.

---

## 5. AI asistanı

Altyapı hazır, şu an **ücretsiz yerel modda** çalışır: harici API kullanmaz, sorulara `profile.ts` içeriğinden en ilgili bilgileri bularak yanıt verir. Doldurulmamış (`[…]`) alanlar asistana verilmez, böylece uydurma bilgi üretmez.

- **Denemek için:** `.env.local` içinde `NEXT_PUBLIC_ASSISTANT_ENABLED=true` yapıp `npm run dev`'i yeniden başlatın. Sağ altta "Asistana sor" butonu çıkar.
- **İleride bir LLM bağlamak için:** `src/lib/assistant/providers/` içine yeni bir sağlayıcı ekleyin (`AssistantProvider` arayüzü), `providers/index.ts`'e kaydedin ve `ASSISTANT_PROVIDER` değişkeniyle seçin. Hazır sistem talimatı `prompt.ts` içinde; arama katmanı (`retrieval.ts`) RAG bağlamı olarak aynen kullanılabilir.

---

## 6. Yapılan optimizasyonlar

- **SEO:** dil bazlı başlık/açıklama, canonical + hreflang (tr, en, x-default), Open Graph ve Twitter kartları, otomatik OG görseli, `sitemap.xml`, `robots.txt`, schema.org `Person` JSON-LD.
- **Performans:** iki dil de build sırasında statik HTML olarak üretilir; fontlar yerel (Geist, harici istek yok); `next/image` ile AVIF/WebP; Lucide ve Framer Motion için paket optimizasyonu; içerik sunucu bileşenlerinde, yalnızca etkileşimli parçalar istemcide.
- **Erişilebilirlik:** "İçeriğe geç" bağlantısı, anlamsal bölümler ve başlık hiyerarşisi, klavyeyle tam gezinme, proje penceresinde odak tuzağı ve Esc ile kapatma, görünür odak halkaları, ekran okuyucu etiketleri, sistemdeki "hareketi azalt" ayarına uyum.
- **Güvenlik başlıkları:** `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`.

## Komutlar

| Komut | Açıklama |
| --- | --- |
| `npm run dev` | Geliştirme sunucusu |
| `npm run build` | Üretim derlemesi |
| `npm run start` | Derlenmiş siteyi çalıştırır |
| `npm run typecheck` | TypeScript kontrolü |
| `npm run check:content` | Doldurulmamış alanları listeler |
