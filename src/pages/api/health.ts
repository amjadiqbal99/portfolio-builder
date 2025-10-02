export default function handler(req, res) {
  if (req.method === 'GET') {
    res.status(200).json({ status: 'OK', message: 'API is healthy' });
  } else {
    res.setHeader('Allow', ['GET']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}