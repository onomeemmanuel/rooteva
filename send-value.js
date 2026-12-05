// Sends the "4 common haircare mistakes" email to every subscriber:  npm run send-value
const fs = require('fs');
const path = require('path');
const send = require('./mailer');
const { value } = require('./emails');
const list = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'subscribers.json'), 'utf8') || '[]');
(async () => {
  for (const s of list) await send(s.email, '4 haircare mistakes to avoid 🌿', value(s.name, (process.env.SITE_URL || 'http://localhost:3000') + '/#products'));
  console.log(`Done: ${list.length} subscriber(s).`);
})();
