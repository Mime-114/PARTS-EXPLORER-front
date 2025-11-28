import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, NavigationExtras } from '@angular/router';
import { AuthService } from '../services/auth';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-parts-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './parts-list.html',
  styleUrl: './parts-list.css',
})
export class PartsList implements OnInit, OnDestroy {

  userName = 'Invitado';

  brand = 'Samsung';       // valores por defecto (por si no viene nada)
  model = 'WF45K6500AW';   // se sobreescriben con lo que mande Explore

  searchTerm = '';

  private userSub?: Subscription;

  parts = [
    {
      id: 1,
      name: 'Tambor',
      partNumber: 'DRUM-001',
      description: 'Tambor de lavadora frontal, compatible con modelos Samsung WF45K6500AW.',
      replacement: 'DRUM-002',
      image: 'https://via.placeholder.com/150?text=Tambor'
    },
    // ... resto igual
  ];

  constructor(
    private router: Router,
    private authService: AuthService
  ) {
    // 👇 Leer marca y modelo enviados desde Explore
    const nav = this.router.getCurrentNavigation();
    const state = nav?.extras?.state as { brand?: string; model?: string } | undefined;

    if (state?.brand) {
      this.brand = state.brand;
    }
    if (state?.model) {
      this.model = state.model;
    }
  }

  get filteredParts() {
    if (!this.searchTerm) {
      return this.parts;
    }
    const term = this.searchTerm.toLowerCase();
    return this.parts.filter(part =>
      part.name.toLowerCase().includes(term) ||
      part.partNumber.toLowerCase().includes(term) ||
      part.description.toLowerCase().includes(term)
    );
  }

  ngOnInit(): void {
    this.searchTerm = '';

    // 👇 Suscribirnos al usuario logueado
    this.userSub = this.authService.currentUser$.subscribe(user => {
      this.userName = this.authService.getDisplayName(user);
    });
  }

  ngOnDestroy(): void {
    if (this.userSub) {
      this.userSub.unsubscribe();
    }
  }

  onSearchPart(): void {
    console.log('Buscando repuesto:', this.searchTerm);
  }

  onPartClick(part: any): void {
    console.log('Ir al detalle de:', part);
    this.router.navigate(['/parts', part.id]);
  }
}
