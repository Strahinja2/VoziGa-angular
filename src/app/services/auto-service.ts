import { Injectable } from '@angular/core';
import { db, NoviOglas, Oglas } from '../oglasi-db';

export type { Oglas }; // re-eksport interfejsa

@Injectable({
  providedIn: 'root'
})
export class AutoService {
  constructor() {}

  // Dodavanje novog oglasa
  async dodajOglas(oglas: Omit<Oglas, 'id'>): Promise<number> {
    try {
      return await db.oglasi.add(oglas as any);  // bypass TS check
    } catch (error) {
      console.error('Greška prilikom dodavanja oglasa:', error);
      throw error;
    }
  }

  // Preuzimanje svih oglasa
  async getAll(): Promise<Oglas[]> {
    try {
      return await db.oglasi.toArray();
    } catch (error) {
      console.error('Greška prilikom učitavanja oglasa:', error);
      return [];
    }
  }

  // Brisanje oglasa po ID
  async obrisiOglas(id: number): Promise<void> {
    try {
      await db.oglasi.delete(id);
    } catch (error) {
      console.error('Greška prilikom brisanja oglasa:', error);
    }
  }

  // Alias metoda (ako si negde pozivao delete umesto obrisiOglas)
  async delete(id: number): Promise<void> {
    return this.obrisiOglas(id);
  }

  // Izmena postojećeg oglasa
  async izmeniOglas(oglas: Oglas): Promise<void> {
    if (!oglas.id) {
      throw new Error('Oglas mora imati ID za izmenu.');
    }
    try {
      await db.oglasi.update(oglas.id, oglas);
    } catch (error) {
      console.error('Greška prilikom izmene oglasa:', error);
    }
  }

  // Pretraga po ID
  async nadjiOglasPoId(id: number): Promise<Oglas | undefined> {
    try {
      return await db.oglasi.get(id);
    } catch (error) {
      console.error('Greška prilikom pretrage oglasa po ID-u:', error);
      return undefined;
    }
  }

  // Brisanje svih oglasa
  async ocistiSveOglase(): Promise<void> {
    try {
      await db.oglasi.clear();
    } catch (error) {
      console.error('Greška prilikom brisanja svih oglasa:', error);
    }
  }

  // Preuzimanje oglasa po statusu (pending, approved, rejected)
  async getByStatus(status: string): Promise<Oglas[]> {
    try {
      return await db.oglasi.where('status').equals(status).toArray();
    } catch (error) {
      console.error('Greška prilikom filtriranja oglasa po statusu:', error);
      return [];
    }
  }

  // Ažuriranje statusa oglasa
  async updateStatus(id: number, newStatus: 'pending' | 'approved' | 'rejected'): Promise<void> {
    try {
      await db.oglasi.update(id, { status: newStatus });
    } catch (error) {
      console.error('Greška prilikom izmene statusa oglasa:', error);
    }
  }
}
