const mongoose = require('mongoose');

// Definiamo uno "sotto-schema" per il metodo di pagamento
const paymentMethodSchema = new mongoose.Schema({
    type: {
        type: String,
        required: true,
        enum: ['Bonifico Bancario', 'Carta di Credito'] // Tipi di pagamento consentiti
    },
    details: {
        // Un campo flessibile per contenere i dettagli specifici (es. IBAN o dati della carta)
        type: mongoose.Schema.Types.Mixed,
        required: true
    }
}, { _id: false }); // Non creiamo un ID separato per questo sotto-documento

const companySchema = new mongoose.Schema({
    companyIdentifier: {
        type: String,
        required: true,
        unique: true,
        index: true
    },
    name: {
        type: String,
        required: true
    },
    // Aggiungiamo il nuovo campo allo schema principale
    paymentMethod: paymentMethodSchema 
}, { timestamps: true });

module.exports = mongoose.model('Company', companySchema);

