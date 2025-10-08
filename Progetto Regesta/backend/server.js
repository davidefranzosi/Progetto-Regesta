import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import Computer from './models/Computer.js';
import User from './models/User.js';
import authRoutes from './routes/auth.js';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Connessione al Database
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Connesso a MongoDB!'))
  .catch((err) => console.error('❌ Errore di connessione a MongoDB:', err));

// API Routes
app.use('/api/auth', authRoutes);

// --- API per i Computer ---

// GET tutti i computer
app.get('/api/computers', async (req, res) => {
    try {
        const computers = await Computer.find();
        res.json(computers);
    } catch (err) {
        res.status(500).json({ message: 'Errore nel recuperare i computer' });
    }
});

// POST un nuovo computer
app.post('/api/computers', async (req, res) => {
    console.log("Dati ricevuti dal frontend per la creazione:", req.body);
    const newComputer = new Computer(req.body);
    try {
        const savedComputer = await newComputer.save();
        res.status(201).json(savedComputer);
    } catch (err) {
        console.error("!!! ERRORE DURANTE IL SALVATAGGIO:", err);
        res.status(400).json({ message: 'Errore nella creazione del computer', error: err.message });
    }
});

// PATCH (aggiorna) un computer
app.patch('/api/computers/:id', async (req, res) => {
    try {
        const updatedComputer = await Computer.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            { new: true }
        );
        res.json(updatedComputer);
    } catch (err) {
        res.status(400).json({ message: 'Errore nell\'aggiornamento del computer' });
    }
});

// DELETE un computer
app.delete('/api/computers/:id', async (req, res) => {
    try {
        await Computer.findByIdAndDelete(req.params.id);
        res.json({ message: 'Computer eliminato con successo' });
    } catch (err) {
        res.status(500).json({ message: 'Errore nell\'eliminazione del computer' });
    }
});


// Avvio del server
app.listen(PORT, () => {
    console.log(`🚀 Server backend in ascolto sulla porta ${PORT}`);
});

