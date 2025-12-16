# 🌸 FlowerID - Platform Identifikasi Bunga Berbasis AI

Aplikasi web modern untuk mengidentifikasi bunga menggunakan teknologi deep learning. Dibangun dengan React + Vite untuk frontend dan Flask untuk backend, menggunakan model MobileNetV2.

## 🚀 Cara Menjalankan (Paling Mudah)

### Windows Users

1. **Double-click** file `start_project.bat`
2. Tunggu 5-10 detik
3. Browser akan otomatis terbuka
4. Selesai! 🎉

### Manual (Jika batch file tidak bekerja)

#### Terminal 1 - Backend
```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

#### Terminal 2 - Frontend
```bash
cd frontend
npm install
npm run dev
```

## 🔗 Link Localhost

Setelah project berjalan:

- **🌐 Frontend (Aplikasi)**: http://localhost:3000
- **🔧 Backend API**: http://localhost:5000
- **❤️ Health Check**: http://localhost:5000/api/health

## ✅ Requirements

Sebelum menjalankan, pastikan sudah terinstall:

- [ ] **Python 3.8+** - Download: https://www.python.org/
- [ ] **Node.js 18+** - Download: https://nodejs.org/
- [ ] **Model file** - `flower_classification_model_MobileNetV2.keras` (di root project)
- [ ] **Mapping file** - `cat_to_name.json` (di root project)

## 📁 Struktur Project

```
Sistem_klasifikasi_bunga/
├── backend/              # Flask API
│   ├── app.py           # Main application
│   ├── routes/          # API endpoints
│   └── services/        # Business logic
├── frontend/            # React + Vite
│   └── src/
│       ├── pages/       # Halaman aplikasi
│       ├── components/  # Komponen UI
│       └── services/    # API client
├── start_project.bat    # ⭐ Jalankan ini!
└── stop_project.bat     # Stop semua server
```

## 🎯 Fitur Utama

- ✅ Identifikasi bunga instan dengan AI
- ✅ Drag & drop upload gambar
- ✅ Menampilkan top-3 prediksi
- ✅ Confidence score yang jelas
- ✅ Dark/Light mode
- ✅ Animasi yang smooth
- ✅ Responsive design

## 🛑 Cara Menghentikan

**Opsi 1**: Tutup kedua window (Backend & Frontend)

**Opsi 2**: Double-click `stop_project.bat`

## 🐛 Troubleshooting

### Python tidak ditemukan
- Install Python dari https://www.python.org/
- Pastikan centang "Add Python to PATH"

### Node.js tidak ditemukan
- Install Node.js dari https://nodejs.org/
- Pilih versi LTS

### Model file tidak ditemukan
- Pastikan `flower_classification_model_MobileNetV2.keras` ada di **root project**
- Bukan di dalam folder `backend` atau `frontend`

### Port sudah digunakan
- Tutup aplikasi lain yang menggunakan port 5000 atau 3000
- Atau ubah port di konfigurasi

### Frontend tidak bisa connect ke backend
- Pastikan backend sudah running di port 5000
- Cek apakah ada error di window backend

## 📖 Dokumentasi Lengkap

- `PANDUAN_JALANKAN.md` - Panduan lengkap dalam Bahasa Indonesia
- `QUICK_START.md` - Quick start guide
- `README.md` - Dokumentasi lengkap (English)
- `SETUP.md` - Setup instructions

## 💡 Tips

1. **Gunakan gambar yang jelas** untuk hasil terbaik
2. **Format yang didukung**: PNG, JPG, JPEG, GIF, WEBP
3. **Ukuran maksimal**: 10MB
4. **Jalankan backend dulu** sebelum frontend

## 🎨 Cara Menggunakan

1. Buka http://localhost:3000
2. Klik "Get Started" atau "Identify"
3. Upload gambar bunga (drag & drop atau klik)
4. Klik "Identify Flower"
5. Lihat hasil prediksi dengan confidence score!

## 📞 Butuh Bantuan?

1. Cek file `PANDUAN_JALANKAN.md` untuk troubleshooting lengkap
2. Pastikan semua requirements sudah terinstall
3. Cek apakah kedua server (backend & frontend) sudah running

---

**Selamat menggunakan FlowerID! 🌸**

*Dibuat dengan ❤️ untuk identifikasi bunga*

