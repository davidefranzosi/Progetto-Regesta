const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// --- REGISTRAZIONE UTENTE (SIGNUP) con logica di sicurezza avanzata ---
router.post('/signup', async (req, res) => {
    const { username, email, password, company, companyIdentifier, adminSecretKey } = req.body;

    if (!username || !email || !password || !company || !companyIdentifier) {
        return res.status(400).json({ message: 'Tutti i campi obbligatori devono essere compilati.' });
    }

    try {
        // 1. Controlla se l'utente esiste già
        let user = await User.findOne({ $or: [{ username }, { email }] });
        if (user) {
            return res.status(400).json({ message: 'Username o email già esistenti.' });
        }

        // 2. NUOVA REGOLA: Controlla che il codice aziendale sia unico per nome azienda
        const existingCompany = await User.findOne({ 
            companyIdentifier: companyIdentifier, 
            company: { $ne: company } // $ne = not equal
        });
        if (existingCompany) {
            return res.status(400).json({ message: 'Questo codice aziendale è già utilizzato da un\'altra azienda.' });
        }
        
        // Determina il ruolo in base alla chiave segreta
        const role = (adminSecretKey === process.env.ADMIN_SECRET_KEY) ? 'admin' : 'user';

        // 3. NUOVA REGOLA: Se l'utente è standard, controlla che un admin esista già per quell'azienda
        if (role === 'user') {
            const adminExists = await User.findOne({ companyIdentifier: companyIdentifier, role: 'admin' });
            if (!adminExists) {
                return res.status(400).json({ message: 'Nessun admin è ancora registrato per questa azienda. Contattare l\'amministratore per creare il primo account.' });
            }
        }
        
        // Se tutti i controlli passano, crea il nuovo utente
        user = new User({ username, email, password, company, companyIdentifier, role });

        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(password, salt);

        await user.save();

        res.status(201).json({ message: 'Utente registrato con successo.' });

    } catch (err) {
        console.error('Errore durante la registrazione:', err.message);
        res.status(500).send('Errore del server');
    }
});

// --- LOGIN UTENTE ---
router.post('/login', async (req, res) => {
    const { username, password } = req.body;
    try {
        let user = await User.findOne({ username });
        if (!user) return res.status(400).json({ message: 'Credenziali non valide.' });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: 'Credenziali non valide.' });

        const payload = {
            user: {
                id: user.id,
                username: user.username,
                role: user.role,
                companyIdentifier: user.companyIdentifier
            }
        };

        jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '8h' }, (err, token) => {
            if (err) throw err;
            res.json({ token });
        });
    } catch (err) {
        res.status(500).send('Errore del server');
    }
});

module.exports = router;

