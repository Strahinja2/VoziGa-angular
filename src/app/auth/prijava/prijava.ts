import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from '../../services/user-service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-prijava',
  standalone: true,
  templateUrl: './prijava.html',
  styleUrls: ['./prijava.scss'],
  imports: [CommonModule, FormsModule]
})
export class PrijavaComponent {
  username = '';
  password = '';
  greska = '';

  constructor(private userService: UserService, private router: Router) {}

  prijaviSe() {
    // ✔ Provera praznih polja pre logina
    if (!this.username || !this.password) {
      this.greska = 'Unesite korisničko ime i lozinku.';
      return;
    }

    const uspesno = this.userService.login(this.username, this.password);

    if (uspesno) {
      this.greska = ''; // brišemo eventualnu staru poruku o grešci
      if (this.userService.isAdmin()) {
        this.router.navigate(['/admin-auto']);
      } else {
        this.router.navigate(['/oglasi']);
      }
    } else {
      this.greska = 'Pogrešno korisničko ime ili lozinka.';
    }
  }
}
