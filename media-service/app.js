console.log("APP.JS TERJALANKAN");
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');

const app = express();

app.use(cors());
app.use(express.json());

// akses folder uploads
app.use('/media', express.static('uploads'));

app.use((req, res, next) => {
  console.log("REQUEST:", req.method, req.url);
  next();
});
// ======================
// ⚙️ MULTER SETUP (HARUS DI ATAS)
// ======================
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + path.extname(file.originalname);
    cb(null, uniqueName);
  }
});

const upload = multer({ storage });


// ======================
// 📡 ENDPOINT UPLOAD (SETELAH MULTER)
// ======================
app.post('/upload', upload.single('file'), (req, res) => {
  console.log("UPLOAD KEPANGGIL");

  res.json({
    message: 'File uploaded successfully',
    file: req.file
  });
});


// ======================
// 🚀 SERVER (PALING BAWAH)
// ======================
app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});