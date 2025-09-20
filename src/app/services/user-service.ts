import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface User {
  id: number;
  username: string;
  email: string;
  password: string;
  role: 'user' | 'admin';
  omiljeniOglasi: number[];
  mojiOglasi: number[];
  odobreniOglasi: number[];
  ime?: string;
  prezime?: string;
  telefon?: string;
  grad?: string;
  ulica?: string;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private users: User[] = [];

  private currentUserSubject: BehaviorSubject<User | null>;
  public currentUser$: Observable<User | null>;

  constructor() {
    const savedUsers = localStorage.getItem('sviKorisnici');
    if (savedUsers) {
      this.users = JSON.parse(savedUsers);
    } else {
      // Ako nema korisnika u localStorage, ubaci defaultne
      this.users = [
        {
          id: 1,
          username: 'admin',
          email: 'admin@voziga.rs',
          password: 'admin123',
          role: 'admin',
          omiljeniOglasi: [],
          mojiOglasi: [],
          odobreniOglasi: [],
          ime: 'Admin',
          prezime: 'Voziga',
          telefon: '0601111111',
          grad: 'Beograd',
          ulica: 'Bulevar Kralja Aleksandra 1'
        },
        {
          id: 2,
          username: 'korisnik',
          email: 'korisnik@voziga.rs',
          password: 'korisnik123',
          role: 'user',
          omiljeniOglasi: [],
          mojiOglasi: [],
          odobreniOglasi: [],
          ime: 'Petar',
          prezime: 'Petrović',
          telefon: '0612222222',
          grad: 'Novi Sad',
          ulica: 'Zmaj Jovina 10'
        }
      ];
      localStorage.setItem('sviKorisnici', JSON.stringify(this.users));
    }

    const savedUser = localStorage.getItem('ulogovaniKorisnik');
    this.currentUserSubject = new BehaviorSubject<User | null>(savedUser ? JSON.parse(savedUser) : null);
    this.currentUser$ = this.currentUserSubject.asObservable();
  }

  register(user: Omit<User, 'id' | 'omiljeniOglasi' | 'mojiOglasi' | 'odobreniOglasi' | 'ime' | 'prezime' | 'telefon' | 'grad' | 'ulica'>): boolean {
    if (this.users.find(u => u.username === user.username || u.email === user.email)) {
      return false;
    }
    const newUser: User = {
      ...user,
      id: this.users.length + 1,
      role: 'user',
      omiljeniOglasi: [],
      mojiOglasi: [],
      odobreniOglasi: [],
      ime: '',
      prezime: '',
      telefon: '',
      grad: '',
      ulica: ''
    };
    this.users.push(newUser);
    localStorage.setItem('sviKorisnici', JSON.stringify(this.users));
    return true;
  }

  login(username: string, password: string): boolean {
    const user = this.users.find(u => u.username === username && u.password === password);
    if (user) {
      this.currentUserSubject.next(user);
      localStorage.setItem('ulogovaniKorisnik', JSON.stringify(user));
      return true;
    }
    return false;
  }

  logout() {
    this.currentUserSubject.next(null);
    localStorage.removeItem('ulogovaniKorisnik');
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  getCurrentUserObservable(): Observable<User | null> {
    return this.currentUser$;
  }

  isAdmin(): boolean {
    return this.getCurrentUser()?.role === 'admin';
  }

  getAllUsers(): User[] {
    return this.users;
  }

  azurirajProfil(azuriraniKorisnik: User) {
    const index = this.users.findIndex(u => u.id === azuriraniKorisnik.id);
    if (index !== -1) {
      this.users[index] = azuriraniKorisnik;
      this.currentUserSubject.next(azuriraniKorisnik);
      localStorage.setItem('sviKorisnici', JSON.stringify(this.users));
      localStorage.setItem('ulogovaniKorisnik', JSON.stringify(azuriraniKorisnik));
    }
  }

  dodajOmiljeniOglas(oglasId: number) {
    const user = this.getCurrentUser();
    if (!user) return;

    if (!user.omiljeniOglasi.includes(oglasId)) {
      user.omiljeniOglasi.push(oglasId);
      this.azurirajUsera(user);
    }
  }

  ukloniOmiljeniOglas(oglasId: number) {
    const user = this.getCurrentUser();
    if (!user) return;

    user.omiljeniOglasi = user.omiljeniOglasi.filter(id => id !== oglasId);
    this.azurirajUsera(user);
  }

  dodajMojOglas(oglasId: number) {
    const user = this.getCurrentUser();
    if (!user) return;

    if (!user.mojiOglasi.includes(oglasId)) {
      user.mojiOglasi.push(oglasId);
      this.azurirajUsera(user);
    }
  }

  ukloniMojOglas(oglasId: number) {
    const user = this.getCurrentUser();
    if (!user) return;

    user.mojiOglasi = user.mojiOglasi.filter(id => id !== oglasId);
    this.azurirajUsera(user);
  }

  dodajOdobreniOglas(oglasId: number) {
    const user = this.getCurrentUser();
    if (!user || user.role !== 'admin') return;

    if (!user.odobreniOglasi.includes(oglasId)) {
      user.odobreniOglasi.push(oglasId);
      this.azurirajUsera(user);
    }
  }

  public azurirajUsera(user: User) {
    const index = this.users.findIndex(u => u.id === user.id);
    if (index !== -1) {
      this.users[index] = user;
      localStorage.setItem('sviKorisnici', JSON.stringify(this.users));
    }
    this.currentUserSubject.next(user);
    localStorage.setItem('ulogovaniKorisnik', JSON.stringify(user));
  }

  isProfileComplete(user: User | null): boolean {
    if (!user) return false;

    return !!(
      user.ime && user.ime.trim() !== '' &&
      user.prezime && user.prezime.trim() !== '' &&
      user.telefon && user.telefon.trim() !== '' &&
      user.grad && user.grad.trim() !== '' &&
      user.ulica && user.ulica.trim() !== ''
    );
  }
}
