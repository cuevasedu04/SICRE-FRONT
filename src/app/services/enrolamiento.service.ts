import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EnrolamientoService {

  // Apunta a tu Django local
  private apiUrl = 'http://127.0.0.1:8000/api/expedientes/';

  constructor(private http: HttpClient) { }

  // 1. Guardar nuevo expediente
  crearExpediente(datos: any): Observable<any> {
    return this.http.post(this.apiUrl, datos);
  }

  // 2. Listar expedientes (para futuras pantallas)
  getExpedientes(): Observable<any> {
    return this.http.get(this.apiUrl);
  }
}