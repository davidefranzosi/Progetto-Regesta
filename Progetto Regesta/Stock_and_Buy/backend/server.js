const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const Computer = require('./models/Computer');
const User = require('./models/User');
const Company = require('./models/Company');
const Message = require('./models/Message');
const Purchase = require('./models/Purchase')

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use('/api/auth', authRoutes);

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
// GET /api/users/me - mostra la pagina delle informazioni utente
app.get('/api/users/me', authMiddleware, async (req, res) => {
    try {
        const user = await User.findById(req.user.id)
            .populate('company', 'name companyIdentifier')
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

// GET /api/computers - rotta per mostrare i computer nella pagina admin e stock
app.get('/api/computers', authMiddleware, async (req, res) => {
    try {
        const computers = await Computer.find({ companyIdentifier: req.user.companyIdentifier });
        res.json(computers);
    } catch (err) {
        res.status(500).json({ message: 'Errore nel recuperare i computer' });
    }
});

// POST /api/computers - rotta per la creazione di un nuovo computer nel DB
app.post('/api/computers', authMiddleware, async (req, res) => {
    if (req.user.role !== 'admin') {
        console.log('Bloccato: l\'utente non è un admin.');
        return res.status(403).json({ message: 'Azione non consentita.' });
    }
    try {
        const computerData = {
            ...req.body,
            companyIdentifier: req.user.companyIdentifier
        };
        
        const newComputer = new Computer(computerData);
        await newComputer.save();
        
        res.status(201).json(newComputer);
    } catch (err) {
        res.status(400).json({ message: `Errore di validazione: ${err.message}` });
    }
});

// DELETE /api/computers/:id - rotta per rimuovere un computer del DB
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

// PATCH rotta con 2 funzioni:
//Funzione 1: rotta per effettuare un acquisto e inserire il record nel DB
//Funzione 2: rotta per effettuare delle modifiche della quantità di un computer nel DB
app.patch('/api/computers/:id', authMiddleware, async (req, res) => {
    try {
        if (req.body && req.body.purchaseDetails) {
            const { quantityToPurchase, providerName, totalPrice } = req.body.purchaseDetails;
            const computer = await Computer.findOneAndUpdate(
                { _id: req.params.id, companyIdentifier: req.user.companyIdentifier },
                { $inc: { quantity: quantityToPurchase } },
                { new: true }
            );
            if (!computer) {
                return res.status(404).json({ message: 'Computer non trovato o non appartenente alla tua azienda.' });
            }
            const company = await Company.findOne({ companyIdentifier: req.user.companyIdentifier });
            if (!company) {
                return res.status(404).json({ message: 'Azienda associata non trovata.' });
            }
            const newPurchase = new Purchase({
                user: req.user.id,
                company: company._id,
                computer: computer._id,
                quantity: quantityToPurchase,
                providerName: providerName,
                totalPrice: totalPrice
            });
            await newPurchase.save();
            return res.json({ message: 'Acquisto completato e registrato con successo!', computer });
        } else {
            const computer = await Computer.findOneAndUpdate(
                { _id: req.params.id, companyIdentifier: req.user.companyIdentifier },
                req.body,
                { new: true, runValidators: true }
            );
            if (!computer) {
                return res.status(404).json({ message: 'Computer non trovato o non appartenente alla tua azienda.' });
            }
            res.json(computer);
        }
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// GET /api/purchases - rotta per visualizzare tutti gli acquisti effettuati
app.get('/api/purchases', authMiddleware, async (req, res) => {
    try {
        const company = await Company.findOne({ companyIdentifier: req.user.companyIdentifier });
        if (!company) {
            return res.status(404).json({ message: 'Azienda non trovata.' });
        }
        const purchases = await Purchase.find({ company: company._id })
            .populate('user', 'username')
            .populate('computer', 'brand model')
            .sort({ createdAt: -1 });
        res.json(purchases);
    } catch (err) {
        res.status(500).json({ message: 'Errore nel recuperare lo storico acquisti.' });
    }
});





// GET /api/company - Recupera i dati dell'azienda dell'utente loggato
app.get('/api/company', authMiddleware, async (req, res) => {
    try {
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

    if (type === 'Bonifico Bancario') {
        const { iban } = details;
        // Controllo base del formato IBAN
        if (!iban || typeof iban !== 'string' || !/^[A-Z]{2}[0-9]{2}[A-Z0-9]{1,30}$/.test(iban.replace(/\s/g, ''))) {
            return res.status(400).json({ message: 'Formato IBAN non valido.' });
        }
    } else if (type === 'Carta di Credito') {
        const { cardNumber, expiryDate, cvv } = details;
        // Controllo numero carta
        if (!cardNumber || typeof cardNumber !== 'string' || !/^\d{16}$/.test(cardNumber.replace(/\s/g, ''))) {
            return res.status(400).json({ message: 'Numero di carta non valido. Deve contenere 16 cifre.' });
        }
        // Controllo data scadenza
        if (!expiryDate || typeof expiryDate !== 'string' || !/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiryDate)) {
            return res.status(400).json({ message: 'Data di scadenza non valida. Usa il formato MM/AA.' });
        }
        // Controllo CVV
        if (!cvv || typeof cvv !== 'string' || !/^\d{3,4}$/.test(cvv)) {
            return res.status(400).json({ message: 'CVV non valido. Deve contenere 3 o 4 cifre.' });
        }
    } else {
        return res.status(400).json({ message: 'Tipo di pagamento non supportato.' });
    }

    try {
        const company = await Company.findOneAndUpdate(
            { companyIdentifier: req.user.companyIdentifier },
            { $set: { paymentMethod: { type, details } } },
            { new: true }
        );

        if (!company) {
            return res.status(404).json({ message: 'Azienda non trovata.' });
        }
        res.json({ message: 'Metodo di pagamento aggiornato con successo.', company });
    } catch (err) {
        res.status(500).json({ message: 'Errore del server durante l\'aggiornamento.' });
    }
});

// POST /api/messages - rotta per l'invio di un messaggio all'amministratore e salva il record nel DB
app.post('/api/messages', authMiddleware, async (req, res) => {
    const { subject, body } = req.body;
    if (!subject || !body) {
        return res.status(400).json({ message: 'Oggetto e corpo del messaggio sono obbligatori.' });
    }
    try {
        const company = await Company.findOne({ companyIdentifier: req.user.companyIdentifier });
        if (!company) {
            return res.status(404).json({ message: 'Azienda non trovata.' });
        }
        const newMessage = new Message({
            sender: req.user.id,
            company: company._id,
            subject,
            body
        });
        await newMessage.save();
        res.status(201).json({ message: 'Messaggio inviato con successo.' });
    } catch (err) {
        res.status(500).json({ message: 'Errore del server durante l\'invio del messaggio.' });
    }
});

// GET /api/messages - Recupera i messaggi (solo per admin)
app.get('/api/messages', authMiddleware, async (req, res) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Accesso negato.' });
    }
    try {
        const company = await Company.findOne({ companyIdentifier: req.user.companyIdentifier });
        const messages = await Message.find({ company: company._id })
            .populate('sender', 'username')
            .sort({ createdAt: -1 });
        res.json(messages);
    } catch (err) {
        res.status(500).json({ message: 'Errore nel recuperare i messaggi.' });
    }
});

// PATCH /api/messages/:id/read - Segna un messaggio come letto (solo per admin)
app.patch('/api/messages/:id/read', authMiddleware, async (req, res) => {
     if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Accesso negato.' });
    }
    try {
        const message = await Message.findByIdAndUpdate(req.params.id, { isRead: true }, { new: true });
        if (!message) {
            return res.status(404).json({ message: 'Messaggio non trovato.' });
        }
        res.json(message);
    } catch (err) {
        res.status(500).json({ message: 'Errore del server.' });
    }
});


// Connessione DB e avvio server
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('✅ Connesso a MongoDB!');
        app.listen(PORT, () => console.log(`🚀 Server backend in ascolto sulla porta ${PORT}`));
    })
    .catch(err => console.error('❌ Errore di connessione a MongoDB:', err));

