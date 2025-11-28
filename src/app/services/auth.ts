// src/app/services/auth.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

export interface LoginResponse {
  id: number;
  nombre?: string;
  correo: string;
  mensaje: string;
  token?: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = 'http://localhost:8080/api/usuarios';

  private currentUserSubject = new BehaviorSubject<LoginResponse | null>(
    this.loadUserFromStorage()
  );
  currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient) {}

  login(username: string, password: string): Observable<LoginResponse> {
    // 👇 Mandamos todas las variantes posibles, el backend tomará
    // sólo las que existan en LoginRequest
    const body = {
      correo: username,      // casi seguro que este existe
      contrasena: password,  // si tu DTO usa "contrasena"
      password: password     // si tu DTO usa "password"
    };

    return this.http
      .post<LoginResponse>(`${this.apiUrl}/login`, body)
      .pipe(
        tap((resp) => {
          console.log('Login OK, respuesta backend:', resp);
          this.currentUserSubject.next(resp);
          localStorage.setItem('usuarioActual', JSON.stringify(resp));
        })
      );
  }

  logout(): void {
    this.currentUserSubject.next(null);
    localStorage.removeItem('usuarioActual');
  }

  private loadUserFromStorage(): LoginResponse | null {
    const raw = localStorage.getItem('usuarioActual');
    if (!raw) return null;
    try {
      return JSON.parse(raw) as LoginResponse;
    } catch {
      console.error('No se pudo parsear usuarioActual de localStorage');
      return null;
    }
  }

  getDisplayName(user: LoginResponse | null): string {
    if (!user) return 'Invitado';
    if (user.nombre && user.nombre.trim().length > 0) return user.nombre;
    if (user.correo) return user.correo;
    return 'Invitado';
  }
}
