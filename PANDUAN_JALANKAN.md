# 🚀 Panduan Menjalankan FlowerID

## Cara Paling Cepat (Windows CMD)

### Langkah 1: Buka Command Prompt (CMD)
- Tekan `Win + R`, ketik `cmd`, tekan Enter
- **PENTING**: Jangan gunakan Git Bash

### Langkah 2: Navigasi ke project
```cmd
cd "C:\my Project\Sistem_klasifikasi_bunga"
```

### Langkah 3: Jalankan script
```cmd
start_project.bat
```

Browser akan otomatis terbuka ke http://localhost:3000

---

## Cara Manual (Jika script tidak bekerja)

### Terminal 1 - Backend

```cmd
cd backend
python -m venv venv
venv\Scripts\activate
pip install --upgrade pip
pip install -r requirements.txt
python app.py
```

### Terminal 2 - Frontend

```cmd
cd frontend
npm install
npm run dev
```

---

## Untuk Git Bash Users

Jika menggunakan Git Bash, gunakan perintah ini untuk aktivasi venv:

```bash
source venv/Scripts/activate
```

Bukan `venv\Scripts\activate`

---

## 🔗 Link Localhost

Setelah kedua server running:

| Service | URL |
|---------|-----|
| **Frontend** | http://localhost:3000 |
| **Backend** | http://localhost:5000 |
| **Health Check** | http://localhost:5000/api/health |

---

## 🐛 Troubleshooting

### Error: TensorFlow tidak ditemukan
```cmd
pip install --upgrade pip
pip install tensorflow
```

### Error: Port sudah digunakan
Tutup aplikasi lain yang menggunakan port 5000 atau 3000

### Error: Model file tidak ditemukan
Pastikan file ini ada di **root project**:
- `flower_classification_model_MobileNetV2.keras`
- `cat_to_name.json`

---

## 💡 Tips

1. Gunakan **CMD** bukan Git Bash untuk menjalankan `.bat` file
2. Pastikan kedua window server tetap terbuka
3. Untuk stop: tutup kedua window atau tekan `Ctrl+C`

---

**Selamat menggunakan FlowerID! 🌸**
