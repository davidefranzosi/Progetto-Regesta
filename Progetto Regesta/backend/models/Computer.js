const mongoose = require('mongoose');

// Definiamo lo schema per la nostra collection 'computers'
const computerSchema = new mongoose.Schema({
  type: {
    type: String,
    required: true,
    enum: ['Desktop', 'Laptop', 'Server'] // Limita i valori possibili
  },
  brand: {
    type: String,
    required: true
  },
  model: {
    type: String,
    required: true
  },
  stockpile:{
    type: Number,
    required:true,
    min:0
  },
  specs: {
    cpu: String,
    ramGB: Number,
    storageGB: Number
  },
  purchaseDate: {
    type: Date,
    default: Date.now
  }
});

const Computer = mongoose.model('Computer', computerSchema);

module.exports = Computer;
