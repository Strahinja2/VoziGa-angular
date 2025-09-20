import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { UserService } from '../../services/user-service'; 

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule, CommonModule],
  template: `
    <nav class="navbar">
      <div class="container">
        <a routerLink="/" class="logo">VoziGa.rs</a>
        <ul class="nav-links">
          <li><a routerLink="/oglasi" routerLinkActive="active">Oglasi</a></li>

          <!-- Ako korisnik nije ulogovan, prikaži Prijavi se i Registruj se -->
          <li *ngIf="!userService.getCurrentUser()">
            <a routerLink="/prijava" routerLinkActive="active">Prijavi se</a>
          </li>
          <li *ngIf="!userService.getCurrentUser()">
            <a routerLink="/registracija" routerLinkActive="active">Registruj se</a>
          </li>

          <!-- Ako je korisnik admin, prikaži Admin Auto -->
          <li *ngIf="userService.isAdmin()">
            <a routerLink="/admin-auto" routerLinkActive="active">Admin Auto</a>
          </li>

          <!-- Ako je korisnik ulogovan i NIJE admin, prikaži Moj profil -->
          <li *ngIf="userService.getCurrentUser() && !userService.isAdmin()">
            <a routerLink="/moj-profil" routerLinkActive="active">Moj profil</a>
          </li>

          <li *ngIf="userService.getCurrentUser() && !userService.isAdmin()">
            <a routerLink="/moji-oglasi" routerLinkActive="active">Moji oglasi</a>
          </li>

          <!-- Ako je korisnik ulogovan, prikaži dugme Logout -->
          <li *ngIf="userService.getCurrentUser()">
            <button (click)="logout()" class="logout-btn">Logout</button>
          </li>
        </ul>

        <!-- Dugme Postavi oglas vodi na prijavu ako nije ulogovan, ili na postavljanje oglasa ako jeste -->
        <button 
          class="postavi-oglas" 
          (click)="onPostaviOglas()">
          Postavi oglas
        </button>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      background-color: #ff0000ff;
      color: white;
      padding: 10px 20px;
      font-family: Arial, sans-serif;
      margin-bottom: 30px;
    }
    .container {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .logo {
      font-weight: bold;
      font-size: 1.5rem;
      color: white;
      text-decoration: none;
    }
    .nav-links {
      list-style: none;
      display: flex;
      gap: 20px;
      margin: 0;
      padding: 0;
      align-items: center;
    }
    .nav-links li a {
      color: white;
      text-decoration: none;
      font-weight: 500;
      padding: 5px 10px;
      border-radius: 3px;
      transition: background-color 0.3s;
    }
    .nav-links li a.active, 
    .nav-links li a:hover {
      background-color: #0056b3;
    }
    .postavi-oglas {
      background-color: #0056b3;
      border: none;
      padding: 8px 16px;
      border-radius: 4px;
      color: white;
      font-weight: 600;
      cursor: pointer;
      transition: background-color 0.3s;
      text-decoration: none;
    }
    .postavi-oglas:hover {
      background-color: #1e7e34;
    }
    .logout-btn {
      background-color: transparent;
      border: none;
      color: white;
      font-weight: 600;
      cursor: pointer;
      padding: 5px 10px;
      border-radius: 3px;
      transition: background-color 0.3s;
    }
    .logout-btn:hover {
      background-color: #0056b3;
    }
  `]
})
export class NavbarComponent {
  constructor(public userService: UserService, private router: Router) {}

  logout() {
    this.userService.logout();
    this.router.navigate(['/']);
  }

  onPostaviOglas() {
    const user = this.userService.getCurrentUser();
    if (!user) {
      this.router.navigate(['/prijava']);
      return;
    }
    if (!this.userService.isProfileComplete(user)) {
      alert('Morate prvo uneti podatke u svom profilu pre nego što možete postaviti oglas.');
      this.router.navigate(['/moj-profil']);
      return;
    }
    this.router.navigate(['/dodaj-oglas']);
  }
}
