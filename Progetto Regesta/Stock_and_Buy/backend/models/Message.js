const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
    sender: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    company: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Company',
        required: true
    },
    subject: {
        type: String,
        required: [true, 'L\'oggetto del messaggio è obbligatorio.'],
        trim: true
    },
    body: {
        type: String,
        required: [true, 'Il corpo del messaggio è obbligatorio.'],
        trim: true
    },
    isRead: {
        type: Boolean,
        default: false
    }
}, { timestamps: true });

module.exports = mongoose.model('Message', messageSchema);
