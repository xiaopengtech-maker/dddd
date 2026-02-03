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
  if (req.method === 'DELETE') {
    const data = readKeys();
    const index = data.keys.indexOf('demo-key');
    if (index === -1) {
      return res.status(404).json({ message: 'Demo key not found' });
    }
    data.keys.splice(index, 1);
    writeKeys(data);
    res.status(200).json({ message: 'Demo key deleted successfully' });
  } else {
    res.setHeader('Allow', ['DELETE']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
