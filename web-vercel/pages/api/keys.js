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

function writeKeys(data) {
  fs.writeFileSync(keysFilePath, JSON.stringify(data, null, 2));
}

export default function handler(req, res) {
  if (req.method === 'GET') {
    // List keys
    const data = readKeys();
    res.status(200).json(data);
  } else if (req.method === 'POST') {
    // Add key
    const { key } = req.body;
    if (!key) {
      return res.status(400).json({ message: 'Key is required' });
    }
    const data = readKeys();
    if (data.keys.includes(key)) {
      return res.status(400).json({ message: 'Key already exists' });
    }
    data.keys.push(key);
    writeKeys(data);
    res.status(200).json({ message: 'Key added successfully' });
  } else if (req.method === 'DELETE') {
    // Delete key
    const { key } = req.body;
    if (!key) {
      return res.status(400).json({ message: 'Key is required' });
    }
    const data = readKeys();
    const index = data.keys.indexOf(key);
    if (index === -1) {
      return res.status(404).json({ message: 'Key not found' });
    }
    data.keys.splice(index, 1);
    writeKeys(data);
    res.status(200).json({ message: 'Key deleted successfully' });
  } else {
    res.setHeader('Allow', ['GET', 'POST', 'DELETE']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
