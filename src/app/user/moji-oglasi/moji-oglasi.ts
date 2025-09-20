import { Component, OnInit } from '@angular/core';
import { AutoService, Oglas } from '../../services/auto-service';
import { UserService, User } from '../../services/user-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-moji-oglasi',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './moji-oglasi.html',
  styleUrls: ['./moji-oglasi.scss']
})
export class MojiOglasiComponent implements OnInit {
  korisnik: User | null = null;
  mojiOglasi: Oglas[] = [];
  praceniOglasi: Oglas[] = [];

  constructor(
    private userService: UserService,
    private autoService: AutoService
  ) {}

  async ngOnInit(): Promise<void> {
    this.korisnik = this.userService.getCurrentUser();
    await this.ucitajOglase();
  }

  // Učitavanje mojih i praćenih oglasa
  private async ucitajOglase(): Promise<void> {
    if (this.korisnik) {
      const sviOglasi = await this.autoService.getAll();

      this.mojiOglasi = sviOglasi.filter(o => o.korisnikId === this.korisnik!.id);

      this.praceniOglasi = sviOglasi.filter(o =>
        this.korisnik!.omiljeniOglasi.includes(o.id!)
      );
    }
  }

  // Brisanje oglasa korisnika
  async obrisiMojOglas(id: number): Promise<void> {
    if (confirm("Da li ste sigurni da želite da obrišete ovaj oglas?")) {
      await this.autoService.obrisiOglas(id);
      await this.ucitajOglase(); // osveži listu nakon brisanja
    }
  }
}
