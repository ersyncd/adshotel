# ADSHotel - Modern Hotel Management System

<p align="center">
    <img src="./image.webp" alt="ADSHotel Banner" width="800" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Laravel-12-red?style=for-the-badge&logo=laravel" alt="Laravel 12">
  <img src="https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react" alt="React 19">
  <img src="https://img.shields.io/badge/TypeScript-5.8-blue?style=for-the-badge&logo=typescript" alt="TypeScript">
  <img src="https://img.shields.io/badge/Filament-3.3-orange?style=for-the-badge" alt="Filament">
  <img src="https://img.shields.io/badge/TailwindCSS-4.1-teal?style=for-the-badge&logo=tailwindcss" alt="TailwindCSS">
</p>

ADSHotel adalah sistem manajemen hotel modern yang dibangun dengan teknologi modern. Proyek ini menyediakan platform lengkap untuk manajemen hotel khusus ADSHotel dengan antarmuka yang elegan dan responsif.

## 🚀 Teknologi yang Digunakan

### Backend
- **Laravel 12** - PHP Framework modern untuk backend API
- **Filament 3.3** - Admin panel yang powerful dan customizable
- **Inertia.js** - Modern monolith dengan React
- **PostgreSQL** - Database relational modern

### Frontend
- **React 19** - Library JavaScript modern dengan TypeScript
- **TailwindCSS 4.1** - Framework CSS utility-first
- **Framer Motion** - Library animasi untuk React
- **React Query** - State management untuk data fetching
- **Zustand** - State management yang ringan

### Tools & Libraries
- **Vite** - Build tool yang cepat
- **TypeScript** - Type-safe JavaScript
- **Lucide React** - Icon library modern
- **React Hot Toast** - Notifikasi yang elegan

## ✨ Fitur Utama

### 🏨 Frontend (Website Publik)
1. **Homepage**
   - Hero section dengan background image
   - Services showcase
   - Featured rooms preview
   - About section
   - Contact information dan lokasi

2. **Hotel Information**
   - Gallery & atmosphere
   - Testimonial dari tamu
   - Informasi lengkap tentang hotel
   - Fasilitas dan layanan

3. **Room Management**
   - Katalog kamar dengan filter
   - Detail kamar lengkap dengan gambar
   - Informasi harga, fasilitas, dan kapasitas
   - Status ketersediaan real-time

4. **Booking System**
   - Form booking yang user-friendly
   - Validasi tanggal check-in/check-out
   - Notifikasi booking via email

5. **Contact & FAQ**
   - Form kontak dengan validasi
   - FAQ section untuk pertanyaan umum
   - Informasi kontak dan lokasi

### ⚡ Backend (Admin Panel - Filament)
1. **Dashboard**
   - Quick access ke fitur utama

2. **Room Management**
   - CRUD operations untuk kamar
   - Upload gambar kamar (WebP/AVIF)
   - Manajemen status ketersediaan
   - Kategorisasi kamar (Standard, Deluxe, Suite)

3. **Booking Management**
   - Kelola semua booking dari tamu
   - Update status booking (Pending, Approved, Rejected)
   - View detail booking lengkap
   - Sistem notifikasi email

4. **Contact Messages**
   - Kelola pesan dari contact form
   - Response tracking
   - Archive message system

5. **User Management**
   - Manajemen admin users
   - Role-based access control
   - User authentication

## 📋 Flow Booking Hotel

### 1. Guest Flow (Frontend)
```
🔍 Browse Rooms → 📋 Select Room → 📅 Choose Dates → 
✍️ Fill Form → 📧 Submit Booking → ✅ Confirmation Email
```

**Detail Proses:**
1. **Room Discovery**: Tamu melihat katalog kamar di halaman `/rooms`
2. **Room Selection**: Klik kamar untuk melihat detail di `/rooms/{slug}`
3. **Booking Form**: Klik "Book Now" menuju `/rooms/{slug}/create`
4. **Form Submission**: Isi form dengan:
   - Nama lengkap
   - Email
   - Tanggal check-in
   - Tanggal check-out
   - Catatan khusus (opsional)
5. **Validation**: System validasi form dan ketersediaan
6. **Confirmation**: Email konfirmasi dikirim ke tamu

### 2. Admin Flow (Backend)
```
📬 Receive Booking → 👀 Review Details → ✅/❌ Approve/Reject → 
📧 Send Notification → 📊 Update Status → 📈 Generate Reports
```

**Detail Proses:**
1. **Notification**: Admin menerima notifikasi booking baru
2. **Review**: Cek detail booking di admin panel
3. **Decision**: Approve atau reject booking
4. **Communication**: Email otomatis ke tamu dengan status
5. **Management**: Update room availability
6. **Reporting**: Track booking statistics

### 3. Sistem Email Otomatis
- **BookingMail**: Konfirmasi booking untuk tamu
- **ContactMail**: Konfirmasi contact form
- **Admin Notifications**: Notifikasi untuk admin

## 🛠️ Instalasi dan Setup

### Prerequisites
- PHP 8.2+
- Node.js 18+
- Composer
- NPM/Yarn

### Langkah Instalasi

1. **Clone Repository**
```bash
git clone <repository-url>
cd ADSHotel
```

2. **Install Dependencies**
```bash
# Backend dependencies
composer install

# Frontend dependencies
npm install
```

3. **Environment Setup**
```bash
# Copy environment file
cp .env.example .env

# Generate application key
php artisan key:generate
```

4. **Database Setup**
```bash
# Run migrations
php artisan migrate

# Seed sample data
php artisan db:seed
```

5. **Storage Link**
```bash
php artisan storage:link
```

6. **Build Assets**
```bash
# Development
npm run dev

# Production
npm run build
```

7. **Run Application**
```bash
# Start Laravel server
php artisan serve

# Start Vite (development)
npm run dev
```

## 📁 Struktur Project

```
ADSHotel/
├── app/
│   ├── Filament/           # Admin panel resources
│   ├── Http/Controllers/   # Web controllers
│   ├── Mail/              # Email templates
│   └── Models/            # Eloquent models
├── database/
│   ├── migrations/        # Database migrations
│   ├── seeders/          # Data seeders
│   └── factories/        # Model factories
├── resources/
│   ├── js/               # React frontend
│   │   ├── components/   # Reusable components
│   │   ├── pages/        # Inertia pages
│   │   └── utils/        # Utility functions
│   └── views/            # Blade templates
└── public/               # Static assets
```

## 🎨 Fitur UI/UX

### Design System
- **Modern Glassmorphism**: Efek blur dan transparansi
- **Dark Theme**: Tema gelap yang elegan
- **Responsive Design**: Optimal di semua perangkat
- **Smooth Animations**: Menggunakan Framer Motion
- **Micro Interactions**: Detail interaksi yang halus

### Performance
- **Image Optimization**: WebP/AVIF format support
- **Lazy Loading**: Optimasi loading gambar
- **Code Splitting**: Bundle splitting otomatis
- **Caching Strategy**: Optimal caching implementation

## 🔒 Keamanan

- **CSRF Protection**: Laravel CSRF middleware
- **SQL Injection Prevention**: Eloquent ORM
- **XSS Protection**: Input sanitization
- **File Upload Security**: Restricted file types
- **Rate Limiting**: API rate limiting

## 📧 Email Configuration

Update `.env` file untuk konfigurasi email:

```env
MAIL_MAILER=smtp
MAIL_HOST=your-smtp-host
MAIL_PORT=587
MAIL_USERNAME=your-email
MAIL_PASSWORD=your-password
MAIL_ENCRYPTION=tls
MAIL_FROM_ADDRESS=noreply@adshotel.com
MAIL_FROM_NAME="ADS Hotel"
```

## 🚀 Production Deployment

### Server Requirements
- PHP 8.2+ dengan extensions: BCMath, Ctype, Fileinfo, JSON, Mbstring, OpenSSL, PDO, Tokenizer, XML
- Web server (Apache/Nginx)
- MySQL/PostgreSQL untuk production
- Node.js untuk asset building

### Deployment Steps
1. Upload files ke server
2. Install dependencies: `composer install --optimize-autoloader --no-dev`
3. Build assets: `npm run build`
4. Set proper permissions untuk storage dan bootstrap/cache
5. Configure web server
6. Set up SSL certificate
7. Configure environment variables
8. Run migrations: `php artisan migrate --force`

## 📱 API Endpoints

### Public Routes
- `GET /` - Homepage
- `GET /hotel` - Hotel information
- `GET /rooms` - Room listing
- `GET /rooms/{slug}` - Room details
- `GET /rooms/{slug}/create` - Booking form
- `GET /contact` - Contact page
- `GET /faq` - FAQ page

### Admin Routes
- `/admin` - Filament admin panel
- Requires authentication

## 🤝 Contributing

1. Fork repository
2. Create feature branch: `git checkout -b feature/new-feature`
3. Commit changes: `git commit -am 'Add new feature'`
4. Push branch: `git push origin feature/new-feature`
5. Submit Pull Request

## 📄 License

Proyek ini menggunakan lisensi MIT. Lihat file [LICENSE](LICENSE) untuk detail.

## 👥 Team

- **Developer**: ADS Team
- **Repository**: [revxcode/adshotel](https://github.com/revxcode/adshotel)
- **Branch**: dev

## 📞 Support

Untuk support dan pertanyaan:
- Email: support@adshotel.com
- GitHub Issues: [Create Issue](https://github.com/revxcode/adshotel/issues)

---

<p align="center">
  Made with ❤️ by ADS Team
</p>
