const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user'
    },
    company: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Company', // Riferimento al modello Company
        required: [true, 'L\'utente deve essere associato a un\'azienda.']
    },
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);

