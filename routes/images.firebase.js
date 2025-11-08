const express = require('express');
const admin = require('firebase-admin');

const router = express.Router();

// Inicializar Firebase solo una vez
if (!admin.apps.length) {
  const serviceAccount = require('../env/serviceAccountKey.json');

  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
}

const db = admin.firestore();

// POST: guardar datos de juego en Firestore
router.post('/upload', async (req, res) => {
  try {
    const { title, genre, releaseDate, userId, hoursPlayed, achievements } = req.body;

    if (!title || !genre || !userId) {
      return res.status(400).json({ message: "Missing fields." });
    }

    // Guardar en Firestore
    const gameRef = await db.collection("games").add({
      title,
      genre,
      releaseDate,
      userId,
      hoursPlayed: Number(hoursPlayed) || 0,
      achievements: Number(achievements) || 0,
      createdAt: new Date()
    });

    res.status(201).json({
      message: "Datos guardados en Firebase.",
      gameId: gameRef.id
    });

  } catch (err) {
    res.status(500).json({
      message: "Error guardando datos en Firebase",
      error: err.message
    });
  }
});

module.exports = router;

