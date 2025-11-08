const multer = require('multer');
const path = require('path');
const express = require("express");
const fs = require('fs');
const SqlService = require("../services/sqlService");

const router = express.Router();
const uploadPath = path.join(__dirname, '..', 'public', 'uploads');

// Crear carpeta si no existe
if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadPath),
  filename: (req, file, cb) => {
    const filename = `${Date.now()}${path.extname(file.originalname)}`;
    cb(null, `image_${filename}`);
  }
});

const upload = multer({ storage });

// POST subir imagen y guardar en MySQL
router.post('/upload', upload.single('image'), async (req, res) => {
  try {
    if (!req.file)
      return res.status(400).json({ message: 'No image file provided.' });

    const { name, email, password } = req.body;

    if (!name || !email || !password)
      return res.status(400).json({ message: 'Missing fields.' });

    const filePath = `/uploads/${req.file.filename}`;

    const db = new SqlService();
    await db.connectToDb();

    await db.query(
      `INSERT INTO user (name, email, password, image, registration_date)
       VALUES (?, ?, ?, ?, NOW())`,
      [name, email, password, filePath]
    );

    await db.closeConnection();

    res.status(201).json({
      message: 'User created and image saved in MySQL.',
      filePath
    });

  } catch (err) {
    res.status(500).json({
      message: 'Error saving to MySQL.',
      error: err.message
    });
  }
});

// GET paginación
router.get('/games', async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    const db = new SqlService();
    await db.connectToDb();

    const results = await db.query(
      `SELECT * FROM game ORDER BY id_game LIMIT ? OFFSET ?`,
      [parseInt(limit), parseInt(offset)]
    );

    await db.closeConnection();

    res.status(200).json({
      page: parseInt(page),
      limit: parseInt(limit),
      results
    });

  } catch (err) {
    res.status(500).json({
      message: 'Error fetching paginated games',
      error: err.message
    });
  }
});

module.exports = router;
