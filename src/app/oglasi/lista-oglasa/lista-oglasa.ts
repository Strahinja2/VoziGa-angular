import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AutoService } from '../../services/auto-service';
import { Oglas } from '../../oglasi-db';
import { UserService, User } from '../../services/user-service';
import { ChatBotComponent } from '../../../../chatbot/chat-bot/chat-bot';

@Component({
  selector: 'app-lista-oglasa',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, ChatBotComponent],
  templateUrl: './lista-oglasa.html',
  styleUrls: ['./lista-oglasa.scss']
})
export class ListaOglasaComponent implements OnInit {
  filterText: string = '';
  sortOption: string = '';
  filterKaroserija: string = '';
  filterGorivo: string = '';
  filterRegion: string = '';

  karoserije: string[] = ['limuzina', 'karavan', 'hečbek', 'kabriolet/roadster', 'kupe', 'monovolumen/minivan', 'džip/suv'];
  goriva: string[] = ['benzin', 'dizel', 'benzin + gas (TNG)', 'benzin + metan (CNG)', 'električni pogon', 'hibridni pogon'];
  regioni: string[] = ['Beograd', 'Centralna Srbija', 'Istočna Srbija', 'Južna Srbija', 'Kosovo i Metohija', 'Vojvodina', 'Zapadna Srbija'];

  automobili: Oglas[] = [];
  ulogovanKorisnik: User | null = null;

  constructor(
    private autoService: AutoService,
    private userService: UserService
  ) {}

  async ngOnInit() {
    this.automobili = await this.autoService.getByStatus('approved');
    this.ulogovanKorisnik = this.userService.getCurrentUser();
  }

  filtriraniAutomobili(): Oglas[] {
    let rezultat = [...this.automobili];

    if (this.filterText) {
      const filter = this.filterText.toLowerCase();
      rezultat = rezultat.filter(a =>
        a.marka.toLowerCase().includes(filter) ||
        a.model.toLowerCase().includes(filter)
      );
    }

    if (this.filterKaroserija) {
      rezultat = rezultat.filter(a => a.karoserija === this.filterKaroserija);
    }

    if (this.filterGorivo) {
      rezultat = rezultat.filter(a => a.gorivo === this.filterGorivo);
    }

    if (this.filterRegion) {
      rezultat = rezultat.filter(a => a.region === this.filterRegion);
    }

    switch (this.sortOption) {
      case 'cenaAsc':
        rezultat.sort((a, b) => a.cena - b.cena);
        break;
      case 'cenaDesc':
        rezultat.sort((a, b) => b.cena - a.cena);
        break;
      case 'godinaAsc':
        rezultat.sort((a, b) => a.godina - b.godina);
        break;
      case 'godinaDesc':
        rezultat.sort((a, b) => b.godina - a.godina);
        break;
    }

    return rezultat;
  }

  resetujFiltere() {
    this.filterText = '';
    this.filterKaroserija = '';
    this.filterGorivo = '';
    this.filterRegion = '';
    this.sortOption = '';
  }

  isZapracen(id: number): boolean {
    return this.ulogovanKorisnik?.omiljeniOglasi?.includes(id) ?? false;
  }

  togglePracenje(id: number) {
    if (!this.ulogovanKorisnik) {
      alert('Morate biti ulogovani da biste pratili oglas.');
      return;
    }

    if (this.isZapracen(id)) {
      this.userService.ukloniOmiljeniOglas(id);
    } else {
      this.userService.dodajOmiljeniOglas(id);
    }

    this.ulogovanKorisnik = this.userService.getCurrentUser();
  }

  // 👇 NOVO: metoda za admina da obriše oglas
  async obrisiOglas(id: number) {
    if (this.ulogovanKorisnik?.role !== 'admin') {
      alert('Samo admin može obrisati oglas.');
      return;
    }

    const potvrda = confirm('Da li ste sigurni da želite da obrišete ovaj oglas?');
    if (!potvrda) return;

    await this.autoService.delete(id); // moraš imati delete metod u AutoService
    this.automobili = this.automobili.filter(a => a.id !== id);
  }

  showChat = false;

  toggleChat() {
    this.showChat = !this.showChat;
  }
}
