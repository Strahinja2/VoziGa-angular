import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Oglas } from '../../oglasi-db';
import { AutoService } from '../../services/auto-service';
import { UserService, User } from '../../services/user-service';

@Component({
  selector: 'app-detalji-oglasa',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div *ngIf="auto; else notFound" class="detalji-container">
      <h2>{{ auto.marka }} {{ auto.model }}</h2>
      <img [src]="auto.slikaUrl" alt="{{ auto.marka }} {{ auto.model }}" />
      <p><strong>Godina:</strong> {{ auto.godina }}</p>
      <p><strong>Cena:</strong> {{ auto.cena | currency:'RSD':'symbol':'1.0-0' }}</p>
      <p><strong>Karoserija:</strong> {{ auto.karoserija }}</p>
      <p><strong>Gorivo:</strong> {{ auto.gorivo }}</p>
      <p><strong>Region:</strong> {{ auto.region }}</p>
      <p><strong>Opis:</strong> {{ auto.opis || 'Nema dodatnog opisa.' }}</p>

      <hr />

      <div *ngIf="korisnik; else noUserInfo">
        <h3>Kontakt informacije</h3>
        <p><strong>Ime:</strong> {{ korisnik.ime || korisnik.username }}</p>
        <p><strong>Prezime:</strong> {{ korisnik.prezime || '-' }}</p>
        <p><strong>Telefon:</strong> {{ korisnik.telefon || '-' }}</p>
        <p><strong>Grad:</strong> {{ korisnik.grad || '-' }}</p>
        <p><strong>Ulica:</strong> {{ korisnik.ulica || '-' }}</p>
      </div>

      <ng-template #noUserInfo>
        <p>Nema podataka o korisniku.</p>
      </ng-template>

      <button (click)="nazad()">Nazad na listu</button>
    </div>

    <ng-template #notFound>
      <p>Oglas nije pronađen.</p>
      <button (click)="nazad()">Nazad na listu</button>
    </ng-template>
  `,
  styles: [`
    .detalji-container {
      max-width: 600px;
      margin: 20px auto;
      padding: 20px;
      border: 1px solid #ddd;
      border-radius: 8px;
      background: #fff;
      text-align: center;
    }
    img {
      max-width: 100%;
      height: auto;
      margin-bottom: 15px;
      border-radius: 5px;
    }
    button {
      margin-top: 20px;
      background-color: #007bff;
      color: white;
      border: none;
      padding: 10px 20px;
      border-radius: 5px;
      cursor: pointer;
    }
    button:hover {
      background-color: #0056b3;
    }
  `]
})
export class DetaljiOglasaComponent implements OnInit {
  auto: Oglas | undefined;
  korisnik: User | undefined;

  constructor(
    private route: ActivatedRoute,
    private autoService: AutoService,
    private userService: UserService
  ) {}

  async ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.auto = await this.autoService.nadjiOglasPoId(id);

    if (this.auto && this.auto.korisnikId !== undefined) {
      const sviKorisnici = this.userService.getAllUsers();
      this.korisnik = sviKorisnici.find(u => u.id === this.auto!.korisnikId);
    }
  }

  nazad() {
    window.history.back();
  }
}
