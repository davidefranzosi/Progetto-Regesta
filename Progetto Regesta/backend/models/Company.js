const mongoose = require('mongoose');


const paymentMethodSchema = new mongoose.Schema({
    type: {
        type: String,
        required: true,
        enum: ['Bonifico Bancario', 'Carta di Credito']
    },
    details: {
        type: mongoose.Schema.Types.Mixed,
        required: true
    }
}, { _id: false });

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
    paymentMethod: paymentMethodSchema 
}, { timestamps: true });

module.exports = mongoose.model('Company', companySchema);

