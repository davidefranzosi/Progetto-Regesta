const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const jwt = require('jsonwebtoken');
require('dotenv').config();

// Importazioni dei modelli
const authRoutes = require('./routes/auth');
const Computer = require('./models/Computer');
const User = require('./models/User');
const Company = require('./models/Company');
// QUESTA È LA RIGA FONDAMENTALE CHE RISOLVE L'ERRORE
const Purchase = require('./models/Purchase'); 

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Middleware di autenticazione
const authMiddleware = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (token == null) return res.status(401).json({ message: 'Token mancante' });

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) return res.status(403).json({ message: 'Token non valido' });
        req.user = decoded.user;
        next();
    });
};

// Rotte
app.use('/api/auth', authRoutes);

app.get('/api/users/me', authMiddleware, async (req, res) => {
    try {
        // --- QUESTA È LA CORREZIONE CHIAVE ---
        // Aggiungiamo .populate('company') per caricare i dati completi dell'azienda
        const user = await User.findById(req.user.id)
            .populate('company', 'name companyIdentifier') // Seleziona solo i campi che ci servono
            .select('-password');

        if (!user) {
            return res.status(404).json({ message: 'Utente non trovato' });
        }
        res.json(user);
    } catch (err) {
        console.error("Errore nel caricare i dati utente:", err);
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
    console.log('\n--- RICHIESTA PATCH A /api/computers/:id ---');
    console.log('Dati ricevuti (req.body):', JSON.stringify(req.body, null, 2));

    try {
        // Controlla se è una richiesta di acquisto dallo shop
        if (req.body && req.body.purchaseDetails) {
            console.log('✅ Rilevata richiesta di acquisto.');
            const { quantityToPurchase, providerName, totalPrice } = req.body.purchaseDetails;
            
            // Step 1: Aggiorna la quantità del computer
            console.log(`Aggiornamento quantità per PC ID: ${req.params.id}. Aggiungo: ${quantityToPurchase}`);
            const computer = await Computer.findOneAndUpdate(
                { _id: req.params.id, companyIdentifier: req.user.companyIdentifier },
                { $inc: { quantity: quantityToPurchase } },
                { new: true }
            );

            if (!computer) {
                console.error('!!! Computer non trovato o non appartenente all\'azienda.');
                return res.status(404).json({ message: 'Computer non trovato o non appartenente alla tua azienda.' });
            }

            // Step 2: Trova l'azienda dell'utente
            const company = await Company.findOne({ companyIdentifier: req.user.companyIdentifier });
            if (!company) {
                 console.error('!!! Azienda associata non trovata.');
                return res.status(404).json({ message: 'Azienda associata non trovata.' });
            }

            // Step 3: Crea il record dell'acquisto
            console.log('Creazione record di acquisto...');
            const newPurchase = new Purchase({
                user: req.user.id,
                company: company._id,
                computer: computer._id,
                quantity: quantityToPurchase,
                providerName: providerName,
                totalPrice: totalPrice
            });
            await newPurchase.save();
            console.log('✅ Record di acquisto salvato con successo.');

            return res.json({ message: 'Acquisto completato e registrato con successo!', computer });

        } else {
            console.log('ℹ️ Rilevata richiesta di modifica generica (da pannello admin).');
            // Se non è un acquisto, è una normale modifica dall'admin panel
            const computer = await Computer.findOneAndUpdate(
                { _id: req.params.id, companyIdentifier: req.user.companyIdentifier },
                req.body,
                { new: true, runValidators: true }
            );
            if (!computer) {
                 console.error('!!! Computer non trovato o non appartenente all\'azienda per la modifica.');
                return res.status(404).json({ message: 'Computer non trovato o non appartenente alla tua azienda.' });
            }
            res.json(computer);
        }

    } catch (err) {
        console.error("!!! Errore durante l'aggiornamento del computer:", err);
        res.status(400).json({ message: err.message });
    }
});


// --- NUOVA API PER LO STORICO ACQUISTI ---
app.get('/api/purchases', authMiddleware, async (req, res) => {
    console.log('\n--- TENTATIVO DI RECUPERO STORICO ACQUISTI ---');
    try {
        console.log('Recupero azienda per l\'utente:', req.user.username);
        const company = await Company.findOne({ companyIdentifier: req.user.companyIdentifier });
        
        if (!company) {
            console.error('!!! Azienda non trovata per companyIdentifier:', req.user.companyIdentifier);
            return res.status(404).json({ message: 'Azienda non trovata.' });
        }
        console.log('Azienda trovata con ID:', company._id);

        console.log('Recupero acquisti per l\'ID azienda...');
        const purchases = await Purchase.find({ company: company._id })
            .populate('user', 'username')
            .populate('computer', 'brand model')
            .sort({ createdAt: -1 });
        
        console.log(`Trovati ${purchases.length} acquisti.`);
        res.json(purchases);

    } catch (err) {
        // Log dell'errore specifico
        console.error('!!! ERRORE CRITICO nel recuperare lo storico acquisti:', err);
        res.status(500).json({ message: 'Errore nel recuperare lo storico acquisti.' });
    }
});





// GET /api/company - Recupera i dati dell'azienda dell'utente loggato
app.get('/api/company', authMiddleware, async (req, res) => {
    try {
        // Cerca l'azienda usando l'identificativo presente nel token dell'utente
        const company = await Company.findOne({ companyIdentifier: req.user.companyIdentifier });
        if (!company) {
            return res.status(404).json({ message: 'Azienda non trovata.' });
        }
        res.json(company);
    } catch (err) {
        res.status(500).json({ message: 'Errore del server.' });
    }
});

// PATCH /api/company/payment - Aggiorna il metodo di pagamento (solo per admin)
app.patch('/api/company/payment', authMiddleware, async (req, res) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Azione non consentita. Accesso riservato agli admin.' });
    }
    
    const { type, details } = req.body;
    if (!type || !details) {
        return res.status(400).json({ message: 'Dati del metodo di pagamento incompleti.' });
    }

    try {
        const company = await Company.findOneAndUpdate(
            { companyIdentifier: req.user.companyIdentifier },
            { $set: { paymentMethod: { type, details } } }, // Aggiorna il campo paymentMethod
            { new: true } // Restituisce il documento aggiornato
        );

        if (!company) {
            return res.status(404).json({ message: 'Azienda non trovata.' });
        }
        res.json({ message: 'Metodo di pagamento aggiornato con successo.', company });
    } catch (err) {
        res.status(500).json({ message: 'Errore del server durante l\'aggiornamento.' });
    }
});


// Connessione DB e avvio server
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('✅ Connesso a MongoDB!');
        app.listen(PORT, () => console.log(`🚀 Server backend in ascolto sulla porta ${PORT}`));
    })
    .catch(err => console.error('❌ Errore di connessione a MongoDB:', err));

