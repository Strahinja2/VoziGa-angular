// oglasi-db.ts

import Dexie, { Table } from 'dexie';

export interface Oglas {
  id: number;
  korisnikId: number;
  marka: string;
  model: string;
  godina: number;
  cena: number;
  karoserija: string;
  gorivo: string;
  region: string;
  opis: string;
  slikaUrl: string; // base64 ili URL
  status?: 'pending' | 'approved' | 'rejected';  // striktno tipizirano
}

export type NoviOglas = Omit<Oglas, 'id'>;

export class OglasiDB extends Dexie {
  oglasi!: Table<Oglas, number>;

  constructor() {
    super('OglasiDB');
    this.version(1).stores({
      oglasi: '++id, korisnikId, marka, model, godina, status'
    });
  }
}

export const db = new OglasiDB();
