const express = require('express');
const multer = require('multer');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Omogućavamo serviranje slika iz uploads foldera
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Konfiguracija za čuvanje slika
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    const uniqueName = Date.now() + '-' + file.originalname;
    cb(null, uniqueName);
  }
});
const upload = multer({ storage: storage });

// Ruta za upload slike
app.post('/api/upload', upload.single('slika'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'Nema slike.' });
  }

  // Slika je uploadovana, vraćamo putanju do slike za frontend
  res.json({ slikaUrl: `/uploads/${req.file.filename}` });
});

// Pokretanje servera
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
