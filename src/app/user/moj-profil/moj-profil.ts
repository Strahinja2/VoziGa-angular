import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService, User } from '../../services/user-service';

@Component({
  selector: 'app-moj-profil',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './moj-profil.html',
  styleUrls: ['./moj-profil.scss']
})
export class MojProfilComponent implements OnInit {
  korisnik: User | null = null;

  // dodatni podaci
  ime = '';
  prezime = '';
  telefon = '';
  grad = '';
  ulica = '';
  poruka = '';

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.korisnik = this.userService.getCurrentUser();

    if (this.korisnik) {
      this.ime = this.korisnik.ime || '';
      this.prezime = this.korisnik.prezime || '';
      this.telefon = this.korisnik.telefon || '';
      this.grad = this.korisnik.grad || '';
      this.ulica = this.korisnik.ulica || '';
    }
  }

  sacuvaj() {
    if (!this.korisnik) return;

    this.korisnik.ime = this.ime;
    this.korisnik.prezime = this.prezime;
    this.korisnik.telefon = this.telefon;
    this.korisnik.grad = this.grad;
    this.korisnik.ulica = this.ulica;

    this.userService.azurirajUsera(this.korisnik);
    this.poruka = 'Podaci su uspešno sačuvani.';
  }
}
