const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const jwt = require('jsonwebtoken');
require('dotenv').config();

// Importazioni dei modelli e delle rotte
const authRoutes = require('./routes/auth');
const Computer = require('./models/Computer');
const User = require('./models/User');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

const authMiddleware = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (token == null) return res.status(401).json({ message: 'Token mancante' });

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) return res.status(403).json({ message: 'Token non valido' });
        // L'utente decodificato, che include companyIdentifier, è ora disponibile in req.user
        req.user = decoded.user; 
        next();
    });
};

// Rotte
app.use('/api/auth', authRoutes);

app.get('/api/users/me', authMiddleware, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        if (!user) return res.status(404).json({ message: 'Utente non trovato' });
        res.json(user);
    } catch (err) {
        res.status(500).json({ message: 'Errore del server' });
    }
});

// --- API COMPUTER (ORA SCOPED PER AZIENDA) ---

// GET /api/computers - Restituisce solo i PC dell'azienda dell'utente
app.get('/api/computers', authMiddleware, async (req, res) => {
    try {
        const computers = await Computer.find({ companyIdentifier: req.user.companyIdentifier });
        res.json(computers);
    } catch (err) {
        res.status(500).json({ message: 'Errore nel recuperare i computer' });
    }
});

// POST /api/computers - Crea un PC associandolo automaticamente all'azienda dell'admin
app.post('/api/computers', authMiddleware, async (req, res) => {
    // --- LOG DI DEBUG AGGIUNTI ---
    console.log('\n--- TENTATIVO CREAZIONE PC ---');
    console.log('Utente che effettua la richiesta:', req.user);
    console.log('Dati ricevuti dal frontend (req.body):', req.body);
    
    // Solo un admin può creare
    if (req.user.role !== 'admin') {
        console.log('Bloccato: l\'utente non è un admin.');
        return res.status(403).json({ message: 'Azione non consentita.' });
    }
    try {
        const computerData = {
            ...req.body,
            companyIdentifier: req.user.companyIdentifier // Associa il PC all'azienda dell'admin
        };
        
        console.log('Dati finali pronti per il salvataggio:', computerData);

        const newComputer = new Computer(computerData);
        await newComputer.save();
        
        console.log('Computer salvato con successo nel DB.');
        res.status(201).json(newComputer);
    } catch (err) {
        // --- LOG DI ERRORE MIGLIORATO ---
        console.error('!!! ERRORE DURANTE IL SALVATAGGIO DEL PC NEL DB:', err.message);
        res.status(400).json({ message: `Errore di validazione: ${err.message}` });
    }
});

// DELETE /api/computers/:id - Permette di eliminare solo PC della propria azienda
app.delete('/api/computers/:id', authMiddleware, async (req, res) => {
    try {
        const computer = await Computer.findOneAndDelete({ 
            _id: req.params.id, 
            companyIdentifier: req.user.companyIdentifier 
        });
        if (!computer) return res.status(404).json({ message: 'Computer non trovato o non appartenente alla tua azienda.' });
        res.json({ message: 'Computer eliminato' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// PATCH /api/computers/:id - Permette di modificare solo PC della propria azienda
app.patch('/api/computers/:id', authMiddleware, async (req, res) => {
    try {
        const computer = await Computer.findOneAndUpdate(
            { _id: req.params.id, companyIdentifier: req.user.companyIdentifier }, 
            req.body, 
            { new: true, runValidators: true }
        );
        if (!computer) return res.status(404).json({ message: 'Computer non trovato o non appartenente alla tua azienda.' });
        res.json(computer);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Connessione DB e avvio server
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('✅ Connesso a MongoDB!');
        app.listen(PORT, () => {
            console.log(`🚀 Server backend in ascolto sulla porta ${PORT}`);
        });
    })
    .catch(err => {
        console.error('❌ Errore di connessione a MongoDB:', err);
    });

