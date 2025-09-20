import { Routes } from '@angular/router';

import { HomeComponent } from './home/home';
import { PrijavaComponent } from './auth/prijava/prijava';
import { RegistracijaComponent } from './auth/registracija/registracija';
import { ListaOglasaComponent } from './oglasi/lista-oglasa/lista-oglasa';
import { DetaljiOglasaComponent } from './oglasi/detalji-oglasa/detalji-oglasa';
import { MojiOglasiComponent } from './user/moji-oglasi/moji-oglasi';
import { DodajOglasComponent } from './user/dodaj-oglas/dodaj-oglas';
import { UrediOglasComponent } from './user/uredi-oglas/uredi-oglas';
import { AdminAutoComponent } from './auth/admin/admin-auto/admin-auto';
import { MojProfilComponent } from './user/moj-profil/moj-profil';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'prijava', component: PrijavaComponent },
  { path: 'registracija', component: RegistracijaComponent },
  { path: 'oglasi', component: ListaOglasaComponent },
  { path: 'oglasi/:id', component: DetaljiOglasaComponent },
  { path: 'moji-oglasi', component: MojiOglasiComponent },
  { path: 'dodaj-oglas', component: DodajOglasComponent },
  { path: 'uredi-oglas/:id', component: UrediOglasComponent },
  { path: 'admin-auto', component: AdminAutoComponent},
  { path: 'moj-profil', component: MojProfilComponent },
  { path: '**', redirectTo: '', pathMatch: 'full' },
];
