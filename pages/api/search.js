import strapiApi from '../../lib/api';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { q, locale = 'en' } = req.query;

  if (!q || q.trim().length === 0) {
    return res.status(400).json({ error: 'Search query required' });
  }

  try {
    const results = await strapiApi.search(q.trim(), locale);
    return res.status(200).json(results);
  } catch (error) {
    console.error('Search API error:', error);

    // Return mock data if Strapi is not available
    const mockResults = {
      services: [
        { id: 1, attributes: { title: 'Web Development', slug: 'web-development' } },
        { id: 2, attributes: { title: 'Mobile Apps', slug: 'mobile-apps' } }
      ].filter(s => s.attributes.title.toLowerCase().includes(q.toLowerCase())),
      team: [
        { id: 1, attributes: { name: 'John Doe', role: 'Developer' } },
        { id: 2, attributes: { name: 'Jane Smith', role: 'Designer' } }
      ].filter(t =>
        t.attributes.name.toLowerCase().includes(q.toLowerCase()) ||
        t.attributes.role.toLowerCase().includes(q.toLowerCase())
      )
    };

    return res.status(200).json(mockResults);
  }
}
