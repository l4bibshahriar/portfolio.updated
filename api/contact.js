export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const hook = process.env.DISCORD_CONTACT_WEBHOOK;
  if (!hook) return res.status(500).json({ error: 'Webhook environment variable is missing' });

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  const { name, email, message } = body || {};
  if (typeof name !== 'string' || typeof email !== 'string' || typeof message !== 'string' ||
      !name.trim() || !email.trim() || !message.trim()) {
    return res.status(400).json({ error: 'Please fill in name, email, and message' });
  }
  if (name.trim().length > 100 || email.trim().length > 200 || message.trim().length > 2000) {
    return res.status(400).json({ error: 'One or more fields exceed the allowed length' });
  }

  const sentAt = new Date();
  const isoTime = sentAt.toISOString();
  // Discord embed field values are limited to 1024 characters, so split long messages safely.
  const cleanMessage = message.trim().replace(/@everyone/g, '@\u200beveryone').replace(/@here/g, '@\u200bhere');
  const chunks = cleanMessage.match(/[\s\S]{1,1000}/g) || ['(empty)'];
  const fields = [
    { name: 'Name', value: name.trim().slice(0, 100) },
    { name: 'Email', value: email.trim().slice(0, 200) },
    ...chunks.map((chunk, i) => ({ name: i === 0 ? 'Message' : `Message (continued ${i + 1})`, value: chunk })),
    { name: 'Sent at (UTC)', value: isoTime }
  ];

  const payload = {
    embeds: [{ title: 'Portfolio Contact Message', color: 15548997, fields, timestamp: isoTime }]
  };

  try {
    const response = await fetch(hook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!response.ok) {
      const details = await response.text().catch(() => '');
      return res.status(502).json({ error: `Discord webhook returned ${response.status}${details ? `: ${details.slice(0, 250)}` : ''}` });
    }
    return res.status(200).json({ ok: true });
  } catch (error) {
    return res.status(502).json({ error: 'Server could not reach Discord webhook' });
  }
}
