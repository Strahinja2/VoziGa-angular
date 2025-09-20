import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AutoService } from '../../src/app/services/auto-service';

@Component({
  selector: 'app-chat-bot',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './chat-bot.html',
  styleUrls: ['./chat-bot.scss']
})
export class ChatBotComponent {
  messages: { from: 'user' | 'bot', text: string }[] = [];
  userInput: string = '';

  constructor(private autoService: AutoService) {}

  async sendMessage() {
    if (!this.userInput.trim()) return;

    this.messages.push({ from: 'user', text: this.userInput });

    const response = await this.getBotResponse(this.userInput);
    this.messages.push({ from: 'bot', text: response });

    this.userInput = '';
  }

  async getBotResponse(query: string): Promise<string> {
  const results = await this.autoService.getAll();

  // 1️⃣ Prepoznaj budžet iz poruke
  const brojMatch = query.match(/\d+/);
  let budzet = brojMatch ? parseInt(brojMatch[0]) : null;

  // 2️⃣ Prepoznaj tip auta iz poruke
  let tip: string | null = null;

  if (/gradski/i.test(query)) {
    tip = 'gradski';
  } else if (/porodični|porodican/i.test(query)) {
    tip = 'porodični';
  } else if (/suv|džip/i.test(query)) {
    tip = 'suv';
  } else if (/luksuz|premium/i.test(query)) {
    tip = 'luksuzni';
  }

  // 3️⃣ Prepoznaj gorivo iz poruke
  let gorivo: string | null = null;

  if (/benzin/i.test(query) || /hibrid/i.test(query)) {
    gorivo = 'gradski';
  } else if (/dizel/i.test(query) || /gas/i.test(query) || /cng/i.test(query) || /elektr/i.test(query)) {
    gorivo = 'porodični';
  }

  // 4️⃣ Filtriraj oglase
  let filtrirani = [...results];

  if (budzet) {
    filtrirani = filtrirani.filter(o => o.cena <= budzet);
  }

  if (tip) {
    switch (tip) {
      case 'gradski':
        filtrirani = filtrirani.filter(o =>
          ['hečbek', 'kupe'].includes(o.karoserija.toLowerCase()) ||
          ['benzin', 'hibridni pogon'].includes(o.gorivo.toLowerCase())
        );
        break;
      case 'porodični':
        filtrirani = filtrirani.filter(o =>
          ['karavan', 'monovolumen/minivan'].includes(o.karoserija.toLowerCase()) ||
          ['dizel', 'benzin + gas (tng)', 'benzin + metan (cng)', 'električni pogon'].includes(o.gorivo.toLowerCase())
        );
        break;
      case 'suv':
        filtrirani = filtrirani.filter(o =>
          ['džip/suv'].includes(o.karoserija.toLowerCase())
        );
        break;
      case 'luksuzni':
        filtrirani = filtrirani.filter(o =>
          ['limuzina', 'kupe', 'kabriolet/roadster'].includes(o.karoserija.toLowerCase()) &&
          o.cena > 20000
        );
        break;
    }
  }

  // Ako je samo gorivo prepoznato (korisnik kaže "hoću dizelaša" bez tipa)
  if (!tip && gorivo) {
    if (gorivo === 'gradski') {
      filtrirani = filtrirani.filter(o =>
        ['benzin', 'hibridni pogon'].includes(o.gorivo.toLowerCase())
      );
    } else if (gorivo === 'porodični') {
      filtrirani = filtrirani.filter(o =>
        ['dizel', 'benzin + gas (tng)', 'benzin + metan (cng)', 'električni pogon'].includes(o.gorivo.toLowerCase())
      );
    }
  }

  // 5️⃣ Formiraj odgovor
  if (filtrirani.length === 0) {
    if (budzet && tip) {
      return `Nažalost, nemam ${tip} automobil za budžet do ${budzet}€.`;
    } else if (budzet) {
      return `Nažalost, nemam oglase do ${budzet}€.`;
    } else if (tip) {
      return `Nažalost, trenutno nemam ${tip} automobile.`;
    } else if (gorivo) {
      return `Nažalost, nemam automobile na to gorivo.`;
    }
    return "Nažalost, nemam odgovarajuće oglase.";
  }

  let odgovor = "Evo par predloga:\n" +
    filtrirani.slice(0, 3)
      .map(o => `${o.marka} ${o.model} (${o.godina}) - ${o.cena}€, ${o.karoserija}, ${o.gorivo}`)
      .join('\n');

  return odgovor;
}


}
