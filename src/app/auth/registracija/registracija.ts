import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../../services/user-service';

@Component({
  selector: 'app-registracija',
  standalone: true,
  templateUrl: './registracija.html',
  styleUrls: ['./registracija.scss'],
  imports: [CommonModule, FormsModule],
})
export class RegistracijaComponent {
  username = '';
  email = '';
  password = '';
  potvrdaLozinke = '';
  prihvatioUslove = false;
  greska = '';
  uspeh = '';

  constructor(private userService: UserService, private router: Router) {}

  registrujSe() {
    // Provera da li su sva polja popunjena
    if (!this.username || !this.email || !this.password || !this.potvrdaLozinke) {
      this.greska = 'Sva polja su obavezna';
      this.uspeh = '';
      return;
    }

    // Validacija email formata
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.email)) {
      this.greska = 'Unesite ispravan email (primer: korisnik@email.com)';
      this.uspeh = '';
      return;
    }

    // Provera lozinke i potvrde
    if (this.password !== this.potvrdaLozinke) {
      this.greska = 'Lozinke se ne poklapaju';
      this.uspeh = '';
      return;
    }

    // Provera prihvatanja uslova
    if (!this.prihvatioUslove) {
      this.greska = 'Morate prihvatiti uslove korišćenja';
      this.uspeh = '';
      return;
    }

    // Poziv servisa za registraciju
    const rezultat = this.userService.register({
      username: this.username,
      email: this.email,
      password: this.password,
      role: 'user'
    });

    if (rezultat === true) {
      this.greska = '';
      this.uspeh = 'Uspešno registrovan!';
      setTimeout(() => this.router.navigate(['/prijava']), 1000);
    } else {
      this.uspeh = '';
      this.greska = rezultat.toString();
    }
  }
}
