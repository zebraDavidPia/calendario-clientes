import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Lugar } from '../models/lugar.model';

@Injectable({ providedIn: 'root' })
export class LugarService {
    private readonly http = inject(HttpClient);
    private readonly apiUrl = 'http://localhost:8001/api/lugares/';

    getAll(): Observable<Lugar[]> {
        return this.http.get<Lugar[]>(this.apiUrl);
    }

    create(lugar: Omit<Lugar, 'id'>): Observable<Lugar> {
        return this.http.post<Lugar>(this.apiUrl, lugar);
    }

    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}${id}/`);
    }

    getByFecha(fecha: string): Observable<Lugar[]> {
        return this.http.get<Lugar[]>(this.apiUrl, { params: { fecha } });
    }
}
