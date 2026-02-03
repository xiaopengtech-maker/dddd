import fs from 'fs';
import path from 'path';

const keysFilePath = path.join(process.cwd(), 'keys.json');

function readKeys() {
  try {
    const data = fs.readFileSync(keysFilePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return { keys: [] };
  }
}

export default function handler(req, res) {
  if (req.method === 'GET') {
    const { key } = req.query;
    if (!key) {
      return res.status(400).json({ valid: false });
    }
    const data = readKeys();
    const valid = data.keys.includes(key);
    res.status(200).json({ valid });
  } else {
    res.setHeader('Allow', ['GET']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
