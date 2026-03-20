import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Cliente } from '../models/cliente.model';

@Injectable({ providedIn: 'root' })
export class ClienteService {
    private readonly http = inject(HttpClient);
    private readonly apiUrl = 'http://localhost:8001/api/clientes/';

    getAll(): Observable<Cliente[]> {
        return this.http.get<Cliente[]>(this.apiUrl);
    }

    getById(id: number): Observable<Cliente> {
        return this.http.get<Cliente>(`${this.apiUrl}${id}/`);
    }

    create(cliente: Omit<Cliente, 'id'>): Observable<Cliente> {
        return this.http.post<Cliente>(this.apiUrl, cliente);
    }

    update(id: number, cliente: Partial<Cliente>): Observable<Cliente> {
        return this.http.put<Cliente>(`${this.apiUrl}${id}/`, cliente);
    }

    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}${id}/`);
    }
}
