📋 Proje Hakkında
Kanban Görev Takip Sistemi; yazılım ekiplerinin iş akışını görsel olarak yönetmelerine olanak sağlayan modern bir full-stack web uygulamasıdır. Toyota'nın üretim süreçlerinden doğan Kanban metodolojisine dayanan bu proje, yazılım geliştirme dünyasına uyarlanmış görsel bir görev yönetimi deneyimi sunar.
Uygulama; görev oluşturma, sürükle-bırak ile kolon geçişleri, çoklu pano yönetimi ve kullanıcı kimlik doğrulama gibi temel özellikleri içermektedir.

✨ Özellikler
🗃️ Çoklu Pano Yönetimi: Birden fazla Kanban panosu oluşturun ve yönetin
🔄 Sürükle-Bırak: Görevleri kolonlar arasında kolayca taşıyın
🔐 Güvenli Kimlik Doğrulama: NextAuth.js + JWT ile güvenli oturum yönetimi
📱 Responsive Tasarım: Mobil ve masaüstü uyumlu modern arayüz
⚡ Anlık Güncelleme: Optimistic update yaklaşımı ile akıcı deneyim
🔒 Güvenlik Katmanı: Helmet.js ve rate limiting ile koruma

🛠️ Teknoloji Yığını
Frontend

Next.js 15 — React framework, SSR ve dosya tabanlı yönlendirme
React 18 — Kullanıcı arayüzü kütüphanesi
TypeScript — Tip güvenli JavaScript
TailwindCSS — Utility-first CSS framework
@dnd-kit/core — Sürükle-bırak işlevselliği
Zod — Şema doğrulama

Backend

Node.js + Express — Sunucu tarafı çalışma ortamı ve API
PostgreSQL — İlişkisel veritabanı
Prisma ORM — Veritabanı erişim katmanı
NextAuth.js — Kimlik doğrulama
JWT — Güvenli token yönetimi

Güvenlik & Araçlar

Helmet.js — HTTP güvenlik başlıkları
Rate Limiting — İstek sınırlama middleware
GitHub — Versiyon kontrolü


-----------------------------------------------------------------------

📁 Proje Yapısı
Kanban/
├── kanban-gorev-takip/     # Frontend (Next.js)
│   ├── app/                # Next.js App Router sayfaları
│   ├── components/         # Yeniden kullanılabilir bileşenler
│   │   ├── Board/          # Kanban pano bileşenleri
│   │   ├── Column/         # Kolon bileşenleri
│   │   ├── Task/           # Görev kartı bileşenleri
│   │   └── Auth/           # Kimlik doğrulama bileşenleri
│   ├── lib/                # Yardımcı fonksiyonlar ve API client
│   ├── types/              # TypeScript tip tanımları
│   └── public/             # Statik dosyalar
│
├── kanban-backend/         # Backend (Node.js + Express)
│   ├── prisma/
│   │   └── schema.prisma   # Veritabanı şeması
│   ├── routes/             # API route tanımları
│   ├── controllers/        # İş mantığı kontrolörleri
│   ├── middleware/         # Auth ve güvenlik middleware
│   └── server.js           # Uygulama giriş noktası
│
├── .gitignore
└── README.md

-----------------------------------------------------------------------

🗄️ Veritabanı Modeli
prismamodel User {
  id        String   @id @default(cuid())
  email     String   @unique
  password  String
  name      String?
  boards    Board[]
  createdAt DateTime @default(now())
}

model Board {
  id        String   @id @default(cuid())
  title     String
  userId    String
  user      User     @relation(fields: [userId], references: [id])
  columns   Column[]
  createdAt DateTime @default(now())
}

model Column {
  id      String @id @default(cuid())
  title   String
  order   Int
  boardId String
  board   Board  @relation(fields: [boardId], references: [id])
  tasks   Task[]
}

model Task {
  id          String  @id @default(cuid())
  title       String
  description String?
  order       Int
  columnId    String
  column      Column  @relation(fields: [columnId], references: [id])
}

-----------------------------------------------------------------------

🚀 Kurulum
Gereksinimler

Node.js 18+
PostgreSQL 14+
npm veya yarn


1 Repoyu klonla
Projeyi GitHub'dan bilgisayarına indirir. Terminal açıp aşağıdaki komutu çalıştır; Kanban adında bir klasör oluşacak.

git clone https://github.com/Trayler-1/Kanban.git
cd Kanban


2 Backend bağımlılıklarını yükle
Backend klasörüne gir ve Node.js paketlerini indir. Bu adım Express, Prisma, JWT gibi sunucu taraflı kütüphaneleri kurar.

cd kanban-backend
npm install


3 Frontend bağımlılıklarını yükle
Frontend klasörüne geç ve Next.js, React, TailwindCSS gibi arayüz kütüphanelerini indir.

cd ../kanban-gorev-takip
npm install


4 Ortam değişkenlerini ayarla (.env dosyaları)
Her iki klasörde de .env adında bir dosya oluşturup aşağıdaki değerleri doldurman gerekiyor. Bu dosya veritabanı bağlantısı ve güvenlik anahtarlarını içerir; asla Git'e yükleme.

DATABASE_URL'deki KULLANICI ve SİFRE kısmını kendi PostgreSQL bilgilerinle değiştir. Veritabanını önceden oluşturman gerekiyor.

📁 kanban-backend/.env
DATABASE_URL="postgresql://KULLANICI:SIFRE@localhost:5432/kanban_db"
JWT_SECRET="buraya-rastgele-uzun-bir-anahtar-yaz"

📁 kanban-gorev-takip/.env
NEXTAUTH_SECRET="buraya-baska-bir-rastgele-anahtar-yaz"
NEXT_PUBLIC_API_URL="http://localhost:5000"

💡 Güvenli anahtar üretmek için terminalde şunu çalıştır:
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"


5 Veritabanını oluştur ve migrate et
Prisma, schema.prisma dosyasındaki modelleri okuyarak PostgreSQL'de tabloları otomatik oluşturur. Backend klasöründe çalıştır.
cd kanban-backend
npx prisma migrate dev --name init
npx prisma generate
⚠️ Bu komutu çalıştırmadan önce PostgreSQL'in çalışır durumda olması ve kanban_db veritabanının oluşturulmuş olması gerekiyor.


6 Uygulamayı başlat
İki ayrı terminal penceresi aç; birinde backend, diğerinde frontend sunucusunu başlat.
Terminal 1 — Backend
cd kanban-backend
npm run dev

Terminal 2 — Frontend
cd kanban-gorev-takip
npm run dev

✅ Her şey doğruysa frontend http://localhost:3000, backend ise http://localhost:5000 adresinde çalışacak.
