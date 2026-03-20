import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Reunion, ReunionCreate } from '../models/reunion.model';

@Injectable({ providedIn: 'root' })
export class ReunionService {
    private readonly http = inject(HttpClient);
    private readonly apiUrl = 'http://localhost:8001/api/reuniones/';

    getByClientes(clienteIds: number[]): Observable<Reunion[]> {
        const params: Record<string, string> = {};
        if (clienteIds.length) {
            params['cliente_ids'] = clienteIds.join(',');
        }
        return this.http.get<Reunion[]>(this.apiUrl, { params });
    }

    create(reunion: ReunionCreate): Observable<Reunion> {
        return this.http.post<Reunion>(this.apiUrl, reunion);
    }

    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}${id}/`);
    }
}
