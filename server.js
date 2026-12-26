// server.js (example)
const express = require('express');
const app = express();
app.use(express.static('public')); // HTML yahan

const PAPERS = process.env.PAPERS_API_URL;
const ANALYTICS = process.env.ANALYTICS_API_URL;

app.use(express.text({ type: '*/*' }));

// Student + Admin dono yahan se call karein
app.all('/api/papers', async (req, res) => {
  const r = await fetch(PAPERS, {
    method: req.method,
    body: req.method === 'GET' ? undefined : req.body,
    headers: { 'Content-Type': 'text/plain;charset=utf-8' }
  });
  const text = await r.text();
  res.status(r.status).send(text);
});

app.post('/api/analytics', async (req, res) => {
  await fetch(ANALYTICS, {
    method: 'POST',
    body: req.body,
    headers: { 'Content-Type': 'text/plain;charset=utf-8' }
  });
  res.status(204).end();
});

app.listen(process.env.PORT || 3000);
