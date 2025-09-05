import axios from 'axios';

const STRAPI_URL = process.env.STRAPI_URL || 'http://localhost:1337';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const { email } = req.body;
  if (!email) return res.status(400).json({ error: 'Email required' });
  try {
    // Check existing subscribers
    const existing = await axios.get(`${STRAPI_URL}/api/subscribers?filters[email][$eq]=${encodeURIComponent(email)}`);
    if (existing.data?.data?.length) return res.status(409).json({ error: 'Already subscribed' });
    // Create
    const created = await axios.post(`${STRAPI_URL}/api/subscribers`, { data: { email } });
    return res.status(201).json(created.data);
  } catch (err) {
    console.error(err.toString());
    return res.status(500).json({ error: 'Server error' });
  }
}
