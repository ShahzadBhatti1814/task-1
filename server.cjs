const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

let requests = [];
let idCounter = 1001;
let devices = [];
let deviceCounter = 1;
let profile = { name: 'Demo User', email: 'demo@fixflow.com', phone: '0321-1234567' };

// --- REQUESTS ---
app.post('/api/requests', (req, res) => {
  const { deviceType, brandModel, problem, description, contact } = req.body;
  if (!deviceType || !brandModel || !problem || !contact) {
    return res.status(400).json({ message: 'Sab fields bharo' });
  }
  const newRequest = { id: 'REQ-' + idCounter++, deviceType, brandModel, problem, description: description || '', contact, status: 'Submitted', createdAt: new Date().toISOString() };
  requests.push(newRequest);
  res.status(201).json(newRequest);
});

app.get('/api/requests/:id', (req, res) => {
  const found = requests.find(r => r.id === req.params.id);
  if (!found) return res.status(404).json({ message: 'Nahi mili' });
  res.json(found);
});

app.get('/api/requests', (req, res) => res.json(requests));

app.patch('/api/requests/:id/status', (req, res) => {
  const f = requests.find(r => r.id === req.params.id);
  if (!f) return res.status(404).json({ message: 'Nahi mili' });
  f.status = req.body.status;
  res.json(f);
});

// --- DEVICES ---
app.get('/api/devices', (req, res) => res.json(devices));

app.post('/api/devices', (req, res) => {
  const { deviceType, brand, model, serial, nickname } = req.body;
  if (!deviceType || !brand || !model) return res.status(400).json({ message: 'Type, Brand, Model zaroori hain' });
  const d = { id: 'DEV-' + deviceCounter++, deviceType, brand, model, serial: serial || '', nickname: nickname || '' };
  devices.push(d);
  res.status(201).json(d);
});

app.put('/api/devices/:id', (req, res) => {
  const d = devices.find(x => x.id === req.params.id);
  if (!d) return res.status(404).json({ message: 'Nahi mila' });
  Object.assign(d, req.body);
  res.json(d);
});

app.get('/api/devices/:id', (req, res) => {
  const d = devices.find(x => x.id === req.params.id);
  if (!d) return res.status(404).json({ message: 'Nahi mila' });
  res.json(d);
});

// --- PROFILE ---
app.get('/api/profile', (req, res) => res.json(profile));
app.put('/api/profile', (req, res) => { profile = { ...profile, ...req.body }; res.json(profile); });
app.get('/api/manager/requests', (req, res) => res.json(requests));

app.listen(5000, () => console.log('Backend chal raha hai: http://localhost:5000'));