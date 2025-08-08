const express = require('express');
const path = require('path');

const app = express();
const port = 3000;

// Servir les fichiers statiques du répertoire 'public'
app.use(express.static(path.join(__dirname, '../public')));

app.listen(port, () => {
  console.log(`Serveur en écoute sur http://localhost:${port}`);
});
