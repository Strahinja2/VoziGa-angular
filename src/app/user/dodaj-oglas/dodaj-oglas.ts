import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AutoService } from '../../services/auto-service';
import { UserService } from '../../services/user-service';

@Component({
  selector: 'app-dodaj-oglas',
  standalone: true,
  templateUrl: './dodaj-oglas.html',
  styleUrls: ['./dodaj-oglas.scss'],
  imports: [CommonModule, FormsModule]
})
export class DodajOglasComponent {
  marka = '';
  model = '';
  godina: number | null = null;
  cena: number | null = null;
  karoserija = '';
  gorivo = '';
  region = '';
  opis = '';
  greska = '';
  loading = false;

  previewSlika: string | null = null;
  fajlSlike: File | null = null;

  karoserije = ['limuzina', 'karavan', 'hečbek', 'kabriolet/roadster', 'kupe', 'monovolumen/minivan', 'džip/suv'];
  goriva = ['benzin', 'dizel', 'benzin + gas (TNG)', 'benzin + metan (CNG)', 'električni pogon', 'hibridni pogon'];
  regioni = ['Beograd', 'Centralna Srbija', 'Istočna Srbija', 'Južna Srbija', 'Kosovo i Metohija', 'Vojvodina', 'Zapadna Srbija'];

  constructor(
    private autoService: AutoService,
    private userService: UserService,
    private router: Router
  ) {}

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (!input.files?.length) {
      this.fajlSlike = null;
      this.previewSlika = null;
      return;
    }

    this.fajlSlike = input.files[0];

    const reader = new FileReader();
    reader.onload = () => {
      this.previewSlika = reader.result as string;
    };
    reader.readAsDataURL(this.fajlSlike);
  }

  async dodajOglas() {
    if (!this.marka || !this.model || !this.godina || !this.cena || !this.karoserija || !this.gorivo || !this.region || !this.opis) {
      this.greska = 'Molimo popunite sva polja!';
      return;
    }

    const korisnik = this.userService.getCurrentUser();
    if (!korisnik) {
      this.greska = 'Morate biti prijavljeni da biste postavili oglas.';
      return;
    }

    const slika = this.previewSlika ? this.previewSlika : 'assets/default.jpg';

    this.greska = '';
    this.loading = true;

    try {
      await this.autoService.dodajOglas({
        korisnikId: korisnik.id,
        marka: this.marka,
        model: this.model,
        godina: this.godina,
        cena: this.cena,
        karoserija: this.karoserija,
        gorivo: this.gorivo,
        region: this.region,
        opis: this.opis,
        slikaUrl: slika,
        status: 'pending'  // ako treba da se dodaje status odmah
      });
    

      // Reset forme nakon uspeha
      this.marka = '';
      this.model = '';
      this.godina = null;
      this.cena = null;
      this.karoserija = '';
      this.gorivo = '';
      this.region = '';
      this.opis = '';
      this.previewSlika = null;
      this.fajlSlike = null;

      this.router.navigate(['/moji-oglasi']);
    } catch (error) {
      this.greska = 'Došlo je do greške pri dodavanju oglasa.';
      console.error(error);
    } finally {
      this.loading = false;
    }
  }
}
