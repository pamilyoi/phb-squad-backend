// Import modules
const express = require('express');
const multer = require('multer');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

// --- KONFIGURASI ---
// 1. Konfigurasi CORS (PENTING untuk komunikasi Frontend-Backend)
app.use(cors()); 

// 2. Konfigurasi Multer untuk penyimpanan file
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        // Folder tempat screenshot akan disimpan. Pastikan folder ini ADA!
        cb(null, 'uploads/') 
    },
    filename: function (req, file, cb) {
        // Memberi nama file unik
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({ 
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 } // Batas ukuran file 5MB
});

// Folder untuk menyimpan file yang diupload (pastikan folder ini dibuat: mkdir uploads)
app.use('/uploads', express.static('uploads'));

// --- ENDPOINT PENDAFTARAN ---
app.post('/api/daftar', upload.single('screenshot'), (req, res) => {
    // req.file berisi informasi file screenshot
    // req.body berisi data form (email, nama, dll.)

    // Validasi Sederhana
    if (!req.body.email || !req.body.userID || !req.file) {
        return res.status(400).json({ error: 'Data wajib (Email, User ID, dan Screenshot) harus diisi.' });
    }

    // Mengambil data dari body
    const { email, nama, alamat, jenisKelamin, userID, roleHero, heroFavorit } = req.body;
    
    // Path (lokasi) file screenshot yang tersimpan di server
    const screenshotPath = req.file.path; 

    // TODO: 
    // Bagian ini adalah tempat Anda menghubungkan ke Database (MySQL/PostgreSQL/MongoDB)
    // 1. Buat koneksi database.
    // 2. Tulis query SQL atau kode untuk INSERT data berikut ke tabel:
    //    - email
    //    - nama
    //    - userID
    //    - roleHero
    //    - heroFavorit
    //    - screenshotPath (nilai dari variabel di atas)
    //    - tanggal_daftar (gunakan fungsi database saat ini)
    //    - status ('Pending')

    console.log('--- Data Pendaftar Baru ---');
    console.log('Email:', email);
    console.log('Nama:', nama);
    console.log('Role:', roleHero);
    console.log('File Tersimpan di:', screenshotPath);
    // console.log('Data sukses disimpan ke database...'); // Anggap sukses

    // Kirim Respon Sukses ke Frontend
    res.status(200).json({ 
        message: 'Pendaftaran sukses! Data Anda sedang diproses oleh admin PHB.',
        data: { email: email, path: screenshotPath }
    });
});

// Menjalankan server
app.listen(PORT, () => {
    console.log(`Server Backend PHB berjalan di http://localhost:${PORT}`);
    console.log(`Pastikan Anda membuat folder 'uploads' di direktori ini.`);
});