const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static('public'));


mongoose.connect('mongodb://127.0.0.1:27017/autonyilvantarto')
  .then(() => console.log('Adatbázis OK!'))
  .catch(err => console.error('Adatbázis hiba:', err));

const Auto = mongoose.model('Auto', {
  marka: String,
  tipus: String,
  evjarat: Number,
  ar: Number
});


app.post('/api/login', (req, res) => {
  const { nev, jelszo } = req.body;
  if (nev === 'admin' && jelszo === 'admin123') {
    res.json({ success: true });
  } else {
    res.status(401).json({ success: false });
  }
});


app.get('/api/autok', async (req, res) => {
  const autok = await Auto.find();
  res.json(autok);
});


app.post('/api/autok', async (req, res) => {
  const { marka, tipus, evjarat, ar } = req.body;

  
  if (isNaN(evjarat) || isNaN(ar) || !marka || !tipus) {
    return res.status(400).json({ uzenet: 'Hibás adatok! Kérlek tölts ki mindent, és számokat adj meg!' });
  }

  
  const letezik = await Auto.findOne({ marka: marka, tipus: tipus });
  if (letezik) {
    return res.status(400).json({ uzenet: 'Ez az autó már szerepel a listában!' });
  }

  
  const uj = new Auto({ marka, tipus, evjarat, ar });
  await uj.save();
  res.json({ success: true });
});

app.delete('/api/autok/:id', async (req, res) => {
  await Auto.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

app.listen(3000, () => console.log('Szerver: http://localhost:3000'));