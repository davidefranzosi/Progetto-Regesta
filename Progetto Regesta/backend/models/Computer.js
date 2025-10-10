const mongoose = require('mongoose');

const computerSchema = new mongoose.Schema({
    type: {
        type: String,
        required: [true, 'Il tipo è obbligatorio (es. Laptop, Desktop).']
    },
    brand: {
        type: String,
        required: [true, 'La marca è obbligatoria.']
    },
    model: {
        type: String,
        required: [true, 'Il modello è obbligatorio.']
    },
    specs: {
        cpu: String,
        ramGB: Number,
        storageGB: Number
    },
    price: {
        type: Number,
        required: [true, 'Il prezzo è obbligatorio.'],
        default: 0
    },
    quantity: {
        type: Number,
        required: [true, 'La quantità è obbligatoria.'],
        default: 0
    },
    // --- CAMPO AGGIUNTO ---
    // Associa questo computer a un'azienda specifica.
    companyIdentifier: {
        type: String,
        required: [true, 'L\'identificativo dell\'azienda è obbligatorio.'],
        index: true // Aggiunge un indice per migliorare le performance delle query
    }
}, { timestamps: true });

module.exports = mongoose.model('Computer', computerSchema);

