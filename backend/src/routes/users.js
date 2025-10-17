const express = require('express');
const router = express.Router();

// Puedes agregar rutas de usuarios aquí si las necesitas
router.get('/', (req, res) => {
  res.json({ message: 'Ruta de usuarios' });
});

module.exports = router;