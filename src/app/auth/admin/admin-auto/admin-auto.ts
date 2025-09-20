import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AutoService, Oglas } from '../../../services/auto-service';

@Component({
  selector: 'app-admin-auto',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-auto.html',
  styleUrls: ['./admin-auto.scss']
})
export class AdminAutoComponent implements OnInit {
  automobiliNaOdobrenju: Oglas[] = [];

  constructor(private autoService: AutoService) {}

  ngOnInit(): void {
    this.loadPendingAutos();
  }

  async loadPendingAutos(): Promise<void> {
    this.automobiliNaOdobrenju = await this.autoService.getByStatus('pending');
  }

  async odobri(id?: number): Promise<void> {
    if (id === undefined) return;
    await this.autoService.updateStatus(id, 'approved');
    await this.loadPendingAutos();
  }

  async odbij(id?: number): Promise<void> {
    if (id === undefined) return;
    await this.autoService.updateStatus(id, 'rejected');
    await this.loadPendingAutos();
  }
}
