# 📚 Sistem Bahan Ajar - Universitas Terbuka

Aplikasi web untuk manajemen stok dan tracking pengiriman bahan ajar Universitas Terbuka menggunakan Vue.js 2.

![Vue.js](https://img.shields.io/badge/Vue.js-2.6.14-4FC08D?logo=vue.js)
![License](https://img.shields.io/badge/License-Educational-blue)

## 🚀 Fitur

### 📦 Manajemen Stok Bahan Ajar
- Tampilkan daftar bahan ajar dengan filter UT-Daerah dan kategori
- Tambah, edit, dan hapus bahan ajar
- Status badge (Aman/Menipis/Kosong) berdasarkan stok
- Filter stok menipis/kosong
- Sorting berdasarkan judul, jumlah stok, atau harga

### 🚚 Tracking Delivery Order
- Pencarian DO berdasarkan nomor DO atau NIM
- Timeline perjalanan pengiriman
- Tambah status perjalanan baru
- Riwayat lengkap pengiriman

### 📝 Pembuatan Delivery Order
- Form pembuatan DO baru dengan nomor otomatis
- Pilihan paket bahan ajar
- Detail paket dan total harga otomatis
- Validasi form

## 🛠️ Teknologi

- **Vue.js 2.6.14** - Framework JavaScript
- **Lucide Icons** - Icon library modern
- **CSS Custom Properties** - Styling modern dengan variabel CSS
- **JSON** - Data storage sederhana

## 📁 Struktur Proyek

```
tugas3-vue-ut/
├── index.html                 # Main HTML file
├── assets/
│   ├── css/
│   │   └── style.css         # Global styles
│   └── img/
├── data/
│   └── dataBahanAjar.json    # Data JSON
├── js/
│   ├── app.js                # Vue root instance
│   ├── components/
│   │   ├── app-modal.js      # Modal component
│   │   ├── do-tracking.js    # DO tracking component
│   │   ├── order-form.js     # Order form component
│   │   ├── status-badge.js   # Status badge component
│   │   └── stock-table.js    # Stock table component
│   └── services/
│       └── api.js            # Data service
└── templates/
    ├── app-modal.html        # Modal template
    ├── do-tracking.html      # DO tracking template
    ├── order-form.html       # Order form template
    ├── status-badge.html     # Status badge template
    └── stock-table.html      # Stock table template
```

## 🚀 Cara Menggunakan

### 1. Clone Repository

```bash
git clone https://github.com/naeyanika/tugas3-pbw.git
cd tugas3-pbw
```

### 2. Jalankan dengan Web Server

Karena menggunakan `fetch()` API, aplikasi harus dijalankan melalui web server (tidak bisa langsung dibuka file HTML).

**Opsi A: Live Server (VS Code - Recommended)**

1. Install extension "Live Server" di VS Code
2. Klik kanan pada [`index.html`](index.html)
3. Pilih "Open with Live Server"

**Opsi B: Python HTTP Server**

```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

Buka: `http://localhost:8000`

**Opsi C: Node.js HTTP Server**

```bash
npx http-server -p 8000
```

Buka: `http://localhost:8000`

**Opsi D: PHP Built-in Server**

```bash
php -S localhost:8000
```

### 3. Akses Aplikasi

Buka browser dan akses URL yang diberikan oleh web server.

## 📊 Struktur Data

Data disimpan dalam [`data/dataBahanAjar.json`](data/dataBahanAjar.json) dengan struktur:

```json
{
  "upbjjList": ["Jakarta", "Surabaya", "Makassar", ...],
  "kategoriList": ["MK Wajib", "MK Pilihan", ...],
  "pengirimanList": [
    { "kode": "REG", "nama": "Reguler (3-5 hari)" },
    ...
  ],
  "paket": [
    {
      "kode": "PAKET-UT-001",
      "nama": "PAKET IPS Dasar",
      "isi": ["EKMA4116", "EKMA4115"],
      "harga": 120000
    },
    ...
  ],
  "stok": [
    {
      "kode": "EKMA4116",
      "judul": "Pengantar Manajemen",
      "kategori": "MK Wajib",
      "upbjj": "Jakarta",
      "lokasiRak": "R1-A3",
      "harga": 65000,
      "qty": 28,
      "safety": 20,
      "catatanHTML": "<em>Edisi 2024</em>"
    },
    ...
  ],
  "tracking": [
    {
      "DO2025-0001": {
        "nim": "123456789",
        "nama": "Rina Wulandari",
        "status": "Dalam Perjalanan",
        "ekspedisi": "JNE",
        "tanggalKirim": "2025-08-25",
        "paket": "PAKET-UT-001",
        "total": 120000,
        "perjalanan": [
          {
            "waktu": "2025-08-25 10:12:20",
            "keterangan": "Penerimaan di Loket: TANGSEL"
          }
        ]
      }
    }
  ]
}
```

## 🎨 Komponen Vue

### 📦 Stock Table Component

**File:** [`js/components/stock-table.js`](js/components/stock-table.js)

**Fitur:**
- Filter berdasarkan UT-Daerah dan Kategori
- Sorting multi-kolom (judul, qty, harga)
- Filter stok menipis/kosong
- CRUD operations (Create, Read, Update, Delete)
- Form validation

**Props:**
- `stokData` - Array data stok
- `upbjjList` - Array daftar UT-Daerah
- `kategoriList` - Array daftar kategori

### 🏷️ Status Badge Component

**File:** [`js/components/status-badge.js`](js/components/status-badge.js)

**Fitur:**
- Menampilkan status stok dengan warna
- Icon Lucide dinamis
- Tooltip HTML untuk catatan tambahan

**Props:**
- `qty` - Jumlah stok
- `safety` - Safety stock threshold
- `catatan` - HTML catatan (opsional)

**Logic:**
- `qty === 0` → Badge "Kosong" (merah)
- `qty < safety` → Badge "Menipis" (kuning)
- `qty >= safety` → Badge "Aman" (hijau)

### 📝 Order Form Component

**File:** [`js/components/order-form.js`](js/components/order-form.js)

**Fitur:**
- Generate nomor DO otomatis (format: `DO[YEAR]-[SEQUENCE]`)
- Kalkulasi harga otomatis dari paket
- Validasi form (NIM minimal 9 digit)
- Preview detail paket

**Props:**
- `paketList` - Array daftar paket
- `pengirimanList` - Array daftar ekspedisi
- `trackingData` - Array data tracking
- `stokData` - Array data stok

**Events:**
- `order-created` - Emit ketika order berhasil dibuat

### 🚚 DO Tracking Component

**File:** [`js/components/do-tracking.js`](js/components/do-tracking.js)

**Fitur:**
- Search DO by nomor DO atau NIM
- Timeline perjalanan dengan timestamp
- Add progress tracking dinamis

**Props:**
- `trackingData` - Array data tracking
- `paketList` - Array daftar paket
- `pengirimanList` - Array daftar ekspedisi
- `stokData` - Array data stok

### 🪟 App Modal Component

**File:** [`js/components/app-modal.js`](js/components/app-modal.js)

**Fitur:**
- Reusable modal component
- Slot-based content
- Backdrop click to close
- Animasi fade-in

**Props:**
- `show` - Boolean untuk show/hide
- `title` - String judul modal

**Slots:**
- `body` - Konten modal

## 🎯 Fitur Utama

### Filters & Sorting

```javascript
// Filter berdasarkan UT-Daerah
filters: { upbjj: 'Jakarta' }

// Filter berdasarkan kategori (dinamis per UPBJJ)
filters: { kategori: 'MK Wajib' }

// Filter stok menipis/kosong
filters: { lowStockOnly: true }

// Sort by kolom
sortBy: 'judul' | 'qty' | 'harga'
```

### Validations

- **Kode MK**: Wajib diisi
- **Harga**: Tidak boleh negatif
- **NIM**: Minimal 9 digit
- **Required fields**: Semua field wajib terisi

### Auto-calculations

```javascript
// Generate nomor DO
generatedDONumber() {
  const year = new Date().getFullYear();
  return `DO${year}-${sequence.padStart(4, '0')}`;
}

// Auto-calculate total harga
watch: {
  'formData.paket'(newVal) {
    const paket = this.paketList.find(p => p.kode === newVal);
    this.formData.totalHarga = paket ? paket.harga : 0;
  }
}
```

## 🎨 Styling

Menggunakan CSS custom properties untuk theming konsisten:

```css
:root {
  --primary: #2563eb;
  --success: #10b981;
  --warning: #f59e0b;
  --danger: #ef4444;
  --dark: #1e293b;
  --light: #f1f5f9;
  --white: #ffffff;
  
  --status-aman: #10b981;
  --status-menipis: #f59e0b;
  --status-kosong: #ef4444;
}
```

### Color Scheme

- **Primary**: `#2563eb` (Blue) - Tombol utama, links
- **Success**: `#10b981` (Green) - Status aman, sukses
- **Warning**: `#f59e0b` (Orange) - Status menipis
- **Danger**: `#ef4444` (Red) - Status kosong, delete

## 📱 Responsive Design

- **Mobile-first approach**
- **Grid layout** yang fleksibel
- **Breakpoint**: 768px
- **Touch-friendly** buttons (min 44x44px)

```css
@media (max-width: 768px) {
  .filter-grid { grid-template-columns: 1fr; }
  .form-row { grid-template-columns: 1fr; }
  table { font-size: 0.8rem; }
}
```

## 🔧 Development

### Prerequisites

- Web browser modern (Chrome, Firefox, Edge, Safari)
- Web server (untuk CORS)
- Text editor (VS Code recommended)

### Vue Devtools

Install Vue Devtools extension untuk debugging:

- **Chrome**: [Vue.js devtools](https://chrome.google.com/webstore/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
- **Firefox**: [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)

### Debugging

```javascript
// Enable Vue devtools
Vue.config.devtools = true;

// Debug console logs
console.log('Data loaded:', this.stok);
console.log('Filtered stok:', this.filteredStok);
```

## 🔍 Vue Filters

```javascript
// Currency formatter
Vue.filter('currency', value => 'Rp ' + value.toLocaleString('id-ID'));

// Quantity formatter
Vue.filter('quantity', value => value + ' buah');

// Date formatter
Vue.filter('formatDate', value => {
  const date = new Date(value);
  return `${date.getDate()} ${month} ${date.getFullYear()}`;
});
```

## 📝 Notes

- Data tersimpan di [`dataBahanAjar.json`](data/dataBahanAjar.json) - **tidak persistent**
- Untuk production, gunakan **backend API** dan **database**
- Icons menggunakan [Lucide](https://lucide.dev/)
- Vue version: **2.6.14** (CDN)
- **CORS**: Harus dijalankan melalui web server

## 🐛 Troubleshooting

### Data tidak muncul
- Pastikan file [`dataBahanAjar.json`](data/dataBahanAjar.json) ada di folder `data/`
- Buka Console (F12) untuk cek error
- Pastikan menggunakan web server (bukan file://)

### Icons tidak muncul
- Pastikan Lucide script loaded
- Check Console untuk error
- Coba refresh dengan Ctrl+F5

### Form validation error
- Pastikan semua required field terisi
- NIM minimal 9 digit
- Harga tidak boleh negatif

## 🚀 Future Enhancements

- [ ] Backend API dengan Node.js/Express
- [ ] Database integration (MySQL/PostgreSQL)
- [ ] Authentication & Authorization
- [ ] Export data to Excel/PDF
- [ ] Real-time notifications
- [ ] Barcode scanning
- [ ] Mobile app version

## 👨‍💻 Author

**Nayana Ika**
- GitHub: [@naeyanika](https://github.com/naeyanika)
- Repository: [tugas3-pbw](https://github.com/naeyanika/tugas3-pbw)

## 📄 License

Project ini dibuat untuk keperluan tugas **Pemrograman Berbasis Web** - Universitas Terbuka.

---

<div align="center">

**Universitas Terbuka - Semester 4**

*Pemrograman Berbasis Web - Tugas 3*

Made with ❤️ and ☕ by Nayana Ika

</div>
