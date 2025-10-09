const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const Computer = require('./models/Computer');
const User = require('./models/User');

const app = express();
const PORT = process.env.PORT || 3000;

// --- MIDDLEWARE ESSENZIALI ---
app.use(cors());
app.use(express.json());

// --- MIDDLEWARE DI AUTENTICAZIONE ---
const authMiddleware = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (token == null) {
        return res.status(401).json({ message: 'Accesso non autorizzato: token mancante' });
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) {
            return res.status(403).json({ message: 'Accesso negato: token non valido' });
        }
        req.user = decoded.user;
        next();
    });
};
--
app.use('/api/auth', authRoutes);


app.get('/api/users/me', authMiddleware, async (req, res) => {
    console.log("BACKEND: Ricevuta richiesta per il profilo utente con ID:", req.user.id);
    try {
        const user = await User.findById(req.user.id).select('-password');
        if (!user) {
            return res.status(404).json({ message: 'Utente non trovato' });
        }
        res.json(user);
    } catch (err) {
        console.error("BACKEND ERRORE in /api/users/me:", err.message);
        res.status(500).json({ message: 'Errore del server nel recuperare il profilo' });
    }
});


app.get('/api/computers', authMiddleware, async (req, res) => {
    try {
        const computers = await Computer.find();
        res.json(computers);
    } catch (err) {
        res.status(500).json({ message: 'Errore del server nel recuperare i computer' });
    }
});

app.post('/api/computers', authMiddleware, async (req, res) => {
    try {
        const newComputer = new Computer(req.body);
        await newComputer.save();
        res.status(201).json(newComputer);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

app.delete('/api/computers/:id', authMiddleware, async (req, res) => {
    try {
        const computer = await Computer.findByIdAndDelete(req.params.id);
        if (!computer) {
            return res.status(404).json({ message: 'Computer non trovato' });
        }
        res.json({ message: 'Computer eliminato con successo' });
    } catch (err) {
        res.status(500).json({ message: 'Errore del server durante l\'eliminazione' });
    }
});

app.patch('/api/computers/:id', authMiddleware, async (req, res) => {
    try {
        const computer = await Computer.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!computer) {
            return res.status(404).json({ message: 'Computer non trovato' });
        }
        res.json(computer);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});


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

