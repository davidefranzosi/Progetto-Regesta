const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors'); 
require('dotenv').config();

const Computer = require('./models/Computer');

const app = express();

app.use(cors());
app.use(express.json()); 


app.get('/api/message', (req, res) => {
  // In un'app reale, questi dati verrebbero dal database
  res.json({ message: 'Questo messaggio arriva dal backend Express! 👋' });
});

const uri = process.env.MONGO_URI;
mongoose.connect(uri)
  .then(() => console.log('Connesso a MongoDB!'))
  .catch((err) => console.error('Errore di connessione a MongoDB:', err));

app.get('/api/computers', async (req, res) => {
  try {
    const computers = await Computer.find(); // Trova tutti i documenti nella collection
    res.json(computers);
  } catch (err) {
    res.status(500).json({ message: 'Errore nel recuperare i computer', error: err });
  }
});

// POST: Aggiunge un nuovo computer al database
app.post('/api/computers', async (req, res) => {
  const newComputer = new Computer(req.body);

  try {
    const savedComputer = await newComputer.save();
    res.status(201).json(savedComputer);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.delete('/api/computers/:id', async (req, res) => {
  try {
    const { id } = req.params; // Estrae l'ID dai parametri dell'URL
    const deletedComputer = await Computer.findByIdAndDelete(id);

    if (!deletedComputer) {
      // Se non trova un computer con quell'ID, ritorna 404
      return res.status(404).json({ message: 'Computer non trovato' });
    }
    // Ritorna un messaggio di successo
    res.json({ message: 'Computer eliminato con successo' });
  } catch (err) {
    console.error("!!! ERRORE nell'eliminare il computer:", err);
    res.status(500).json({ message: 'Errore nell\'eliminazione del computer', error: err.message });
  }
});

app.get('/', (req, res) => {
  res.send('Server Express in funzione.');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(` Server in ascolto sulla porta ${PORT}`);
});
