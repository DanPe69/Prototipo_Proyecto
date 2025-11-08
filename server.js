const express = require('express');
const path = require('path');

const firebaseRoutes = require('./routes/images.firebase');
const mysqlRoutes = require('./routes/images.mysql');

const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.use('/firebase', firebaseRoutes);
app.use('/mysql', mysqlRoutes);

app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
  console.log(`Firebase endpoint: http://localhost:${port}/firebase/upload`);
  console.log(`MySQL endpoint:    http://localhost:${port}/mysql/upload`);
});
