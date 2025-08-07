import { NextApiRequest, NextApiResponse } from 'next';
import fs from 'fs';
import path from 'path';

const filePath = path.join(process.cwd(), 'src', 'data', 'reservations.json');

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    const reservations = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    res.status(200).json(reservations);
  } else if (req.method === 'POST') {
    const reservations = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    const newReservation = req.body;
    reservations.push(newReservation);
    fs.writeFileSync(filePath, JSON.stringify(reservations, null, 2));
    res.status(201).json(newReservation);
  } else if (req.method === 'PUT') {
    const { id } = req.query;
    if (!id) return res.status(400).json({ message: 'ID required' });
    let reservations = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    const updatedReservation = req.body;
    const index = reservations.findIndex((r: any) => r.id === id);
    if (index === -1) return res.status(404).json({ message: 'Reservation not found' });
    reservations[index] = updatedReservation;
    fs.writeFileSync(filePath, JSON.stringify(reservations, null, 2));
    res.status(200).json(updatedReservation);
  } else if (req.method === 'DELETE') {
    const { id } = req.query;
    if (!id) return res.status(400).json({ message: 'ID required' });
    let reservations = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    const initialLength = reservations.length;
    reservations = reservations.filter((r: any) => r.id !== id);
    if (reservations.length === initialLength) {
      return res.status(404).json({ message: 'Reservation not found' });
    }
    fs.writeFileSync(filePath, JSON.stringify(reservations, null, 2));
    res.status(200).json({ message: 'Deleted' });
  } else {
    res.status(405).json({ message: 'Method not allowed' });
  }
} 