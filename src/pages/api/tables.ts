import { NextApiRequest, NextApiResponse } from 'next';
import fs from 'fs';
import path from 'path';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const filePath = path.join(process.cwd(), 'src', 'data', 'tables.json');
  if (req.method === 'GET') {
    const tables = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    res.status(200).json(tables);
  } else {
    res.status(405).json({ message: 'Method not allowed' });
  }
} 