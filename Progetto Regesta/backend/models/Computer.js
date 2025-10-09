const mongoose = require('mongoose');

const specsSchema = new mongoose.Schema({
  cpu: {
    type: String,
    trim: true
  },
  ramGB: {
    type: Number,
    min: 0
  },
  storageGB: {
    type: Number,
    min: 0
  }
}, { _id: false });

const computerSchema = new mongoose.Schema({
  type: {
    type: String,
    required: [true, 'Il tipo è obbligatorio (Laptop, Desktop, etc.).'],
    trim: true
  },
  brand: {
    type: String,
    required: [true, 'La marca è obbligatoria.'],
    trim: true
  },
  model: {
    type: String,
    required: [true, 'Il modello è obbligatorio.'],
    trim: true
  },
  specs: {
    type: specsSchema,
    default: () => ({})
  },
  price: {
    type: Number,
    required: [true, 'Il prezzo è obbligatorio.'],
    min: [0, 'Il prezzo non può essere negativo.'],
    default: 0
  },
  quantity: {
    type: Number,
    required: [true, 'La quantità è obbligatoria.'],
    min: [0, 'La quantità non può essere negativa.'],
    default: 0
  }
}, {

  timestamps: true 
});

const Computer = mongoose.model('Computer', computerSchema);

module.exports = Computer;

