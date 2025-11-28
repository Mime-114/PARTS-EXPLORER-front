// src/app/explore/explore.ts
import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth';
import { Subscription } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-explore',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './explore.html',
  styleUrl: './explore.css',
})
export class Explore implements OnInit, OnDestroy {

  searchModel = '';
  userName = 'Invitado';

  private userSub?: Subscription;

  private images = [
    'assets/imagenes/Fondo.png',
    'assets/imagenes/banner.jpg',
    'assets/imagenes/R.png',
  ];

  currentImage = this.images[0];
  private intervalId: any;

  constructor(
    private authService: AuthService,
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Carrusel
    this.intervalId = setInterval(() => {
      const currentIndex = this.images.indexOf(this.currentImage);
      const nextIndex = (currentIndex + 1) % this.images.length;
      this.currentImage = this.images[nextIndex];
    }, 3000);

    // Suscribirse al usuario actual
    this.userSub = this.authService.currentUser$.subscribe((user) => {
      this.userName = this.authService.getDisplayName(user);
    });
  }

  ngOnDestroy(): void {
    if (this.intervalId) clearInterval(this.intervalId);
    if (this.userSub) this.userSub.unsubscribe();
  }

  onSearch(): void {
  const codigo = this.searchModel.trim();

  if (!codigo) {
    alert('Por favor ingresa un modelo para buscar');
    return;
  }

  const url = `http://localhost:8080/api/repuestos/buscar/codigo?codigo=${encodeURIComponent(codigo)}`;

  this.http.get<any[]>(url).subscribe({
next: (resp) => {
  const first = resp[0];

  // 👇 Aquí sacamos marca y modelo de la respuesta
  const brand = first.marcaNombre || first.marca?.nombre || 'Sin marca';
  const model = first.codigo || this.searchModel;

  alert('Referencia encontrada');

  this.router.navigate(
    ['/PartsList'],
    { state: { brand, model } }
  );
},

    error: (err) => {
      console.error('Error al buscar referencia:', err);
      alert('Ocurrió un error al buscar la referencia');
    }
  });
}

}
