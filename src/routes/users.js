const express = require('express');
const router = express.Router();

// Registro de usuario
router.post('/register', async (req, res) => {
    const { email, password, name } = req.body;
    // Aquí conectaremos con Supabase pronto
    res.json({ success: true, message: "Usuario registrado (Simulado)" });
});

// Login
router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    res.json({ success: true, token: "fake-jwt-token" });
});

module.exports = router;
