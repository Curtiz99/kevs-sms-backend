// backend/sms.js — Deploy on Node.js (e.g. Vercel, Railway, Render)
// npm install africastalking express cors

const AfricasTalking = require('africastalking');
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors(), express.json());

const at = AfricasTalking({
  username: 'sandbox',
  apiKey: 'atsk_892e510488baa88ce278178c911edd679959608954be6c11eeddf01ab533883e56dfa120'
});
const sms = at.SMS;

app.post('/send-sms', async (req, res) => {
  const { to, message } = req.body;
  try {
    const result = await sms.send({ to: [to], message, from: 'KEVSVC' });
    res.json({ success: true, result });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Called when a customer submits a request
app.post('/notify-provider', async (req, res) => {
  const { providerPhone, customerName, service, location, jobValue } = req.body;
  const msg = `Kev's Services: New job match!
Customer: ${customerName}
Service: ${service}
Location: ${location}
Value: KES ${jobValue}
Reply ACCEPT to confirm.`;
  try {
    await sms.send({ to: [providerPhone], message: msg, from: 'KEVSVC' });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.listen(3001, () => console.log('SMS backend running on port 3001'));
