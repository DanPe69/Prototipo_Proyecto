const admin = require("firebase-admin");
const path = require("path");

// Importa tu llave privada
const serviceAccount = require("../env/serviceAccountKey.json");

// Inicializa Firebase solo una vez
if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
  });
}

const db = admin.firestore();

class FirebaseService {
  //Guarda los datos del juego en Firestore 

  async saveGameData({ title, genre, releaseDate, userId, hoursPlayed, achievements }) {
    try {
      // Crea un documento en la colección "games"
      const gameRef = db.collection("games").doc();
      await gameRef.set({
        title,
        genre,
        releaseDate,
        userId,
        hoursPlayed: Number(hoursPlayed) || 0,
        achievements: Number(achievements) || 0,
        createdAt: new Date()
      });

      console.log("✅ Datos del juego guardados en Firestore");
      return gameRef.id;
    } catch (error) {
      console.error("❌ Error guardando datos en Firestore:", error);
      throw error;
    }
  }
}

module.exports = new FirebaseService();
