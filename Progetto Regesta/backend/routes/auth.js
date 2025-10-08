const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// È una buona pratica mettere il segreto nelle variabili d'ambiente
const JWT_SECRET = process.env.JWT_SECRET || 'il-tuo-segreto-jwt-super-sicuro';

// POST /api/auth/register
router.post('/register', async (req, res) => {
  const { username, password, adminSecret } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: 'Username e password sono obbligatori.' });
  }

  try {
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).json({ message: 'Username già esistente.' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    let userRole = 'user';
    // Semplice logica per creare un admin tramite una "chiave segreta"
    if (adminSecret === 'REGISTRA_ADMIN_SECRET') {
        userRole = 'admin';
    }

    const newUser = new User({
      username,
      password: hashedPassword,
      role: userRole
    });

    await newUser.save();
    res.status(201).json({ message: 'Utente registrato con successo.' });

  } catch (err) {
    console.error("Errore durante la registrazione:", err);
    res.status(500).json({ message: 'Errore del server durante la registrazione' });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) {
        return res.status(400).json({ message: 'Username e password sono obbligatori.' });
    }

    try {
        const user = await User.findOne({ username });
        if (!user) {
            return res.status(400).json({ message: 'Credenziali non valide.' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Credenziali non valide.' });
        }

        const payload = {
            user: {
                id: user.id,
                username: user.username,
                role: user.role
            }
        };

        const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '1d' });

        res.json({ token });

    } catch (err) {
        console.error("Errore durante il login:", err);
        res.status(500).json({ message: 'Errore del server durante il login' });
    }
});

module.exports = router;

