const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const router = express.Router();

router.post('/register', async (req, res) => {
    try {
        const { username, email, password, company, companyIdentifier, adminSecret } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({ message: 'Username, email e password sono obbligatori.' });
        }

        const existingUser = await User.findOne({ $or: [{ username }, { email }] });
        if (existingUser) {
            return res.status(400).json({ message: 'Username o email già in uso.' });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        let role = 'user';
        if (adminSecret === 'REGISTRA_ADMIN_SECRET') { // Usa una variabile d'ambiente in produzione!
            role = 'admin';
        }

        const newUser = new User({
            username,
            email,
            password: hashedPassword,
            role,
            company,
            companyIdentifier
        });

        await newUser.save();

        res.status(201).json({ message: 'Utente registrato con successo.' });
    } catch (error) {
        console.error("Errore durante la registrazione:", error);
        res.status(500).json({ message: "Errore del server durante la registrazione." });
    }
});

router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ message: 'Username/email e password sono obbligatori.' });
        }
        
        const user = await User.findOne({ 
            $or: [{ username: username }, { email: username }] 
        });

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
                role: user.role,
                companyIdentifier: user.companyIdentifier 
            }
        };

        jwt.sign(
            payload,
            process.env.JWT_SECRET,
            { expiresIn: '1d' },
            (err, token) => {
                if (err) throw err;
                res.json({ token });
            }
        );
    } catch (error) {
        console.error("Errore durante il login:", error);
        res.status(500).json({ message: "Errore del server durante il login." });
    }
});


module.exports = router;

