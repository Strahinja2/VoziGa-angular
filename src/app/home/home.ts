import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.html',
  styleUrls: ['./home.scss']
})
export class HomeComponent {
  naslov = 'Dobrodošli na VoziGa.rs 🚗';
  opis = `VoziGa je moderan sajt za oglašavanje i prodaju automobila.
          Naš cilj je da olakšamo proces kupovine i prodaje vozila – brzo, jednostavno i pregledno.
          Kreirajte svoj oglas, pregledajte ponudu i pronađite idealan auto za sebe.`;
  logoUrl = 'assets/voziga-logo.png'; // napravi svoj logo i stavi ga ovde
  backgroundImg = 'assets/home-banner.jpg'; // možeš staviti sliku auta ili neki stock
}
