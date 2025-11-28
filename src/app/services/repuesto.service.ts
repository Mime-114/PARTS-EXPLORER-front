import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Repuesto {
  id: number;
  codigo: string;
  nombre: string;
  descripcionTecnica?: string;
  // agrega más campos si los necesitas
}

@Injectable({
  providedIn: 'root'
})
export class RepuestoService {

  private apiUrl = 'http://localhost:8080/api/repuestos';

  constructor(private http: HttpClient) {}

  // GET /api/repuestos/buscar/codigo?codigo=XXX
  buscarPorCodigo(codigo: string): Observable<Repuesto[]> {
    const params = new HttpParams().set('codigo', codigo);
    return this.http.get<Repuesto[]>(`${this.apiUrl}/buscar/codigo`, { params });
  }
}
