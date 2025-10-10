const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Company = require('../models/Company');

router.post('/signup', async (req, res) => {
    const { username, email, password, company: companyName, companyIdentifier, adminSecretKey } = req.body;

    try {
        if (await User.findOne({ $or: [{ username }, { email }] })) {
            return res.status(400).json({ message: 'Username o email già esistenti.' });
        }

        const role = (adminSecretKey === "ADMINLOGKEY") ? 'admin' : 'user';
        let company = await Company.findOne({ companyIdentifier });

        if (role === 'admin') {
            if (company) {
                return res.status(400).json({ message: 'Un admin per questa azienda esiste già.' });
            }
            
            const newCompany = new Company({ name: companyName, companyIdentifier });
            company = await newCompany.save();
        } else {
            if (!company) {
                return res.status(400).json({ message: 'Nessun admin è ancora registrato per questa azienda.' });
            }
            if (company.name !== companyName) {
                return res.status(400).json({ message: 'Il nome dell\'azienda non corrisponde a quello associato al codice fornito.' });
            }
        }

       
        const user = new User({
            username,
            email,
            password,
            role,
            company: company._id 
        });

        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(password, salt);
        await user.save();

        res.status(201).json({ message: 'Utente registrato con successo.' });

    } catch (err) {
        console.error('Errore durante la registrazione:', err.message);
        return res.status(500).json({ message: `Errore del server: ${err.message}` });
    }
});


router.post('/login', async (req, res) => {
    const { username, password } = req.body;
    try {
        const user = await User.findOne({ username }).populate('company', 'companyIdentifier');
        if (!user) return res.status(400).json({ message: 'Credenziali non valide.' });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: 'Credenziali non valide.' });

        if (!user.company || !user.company.companyIdentifier) {
            return res.status(500).json({ message: 'Errore di configurazione dell\'account. Contattare l\'assistenza.' });
        }

        const payload = {
            user: {
                id: user.id,
                username: user.username,
                role: user.role,
                companyIdentifier: user.company.companyIdentifier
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

