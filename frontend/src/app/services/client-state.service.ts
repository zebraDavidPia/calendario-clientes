import { Injectable, inject, signal } from '@angular/core';

import { Cliente } from '../models/cliente.model';
import { ClienteService } from './cliente.service';

@Injectable({ providedIn: 'root' })
export class ClientStateService {
    private readonly clienteService = inject(ClienteService);

    selectedClientIds = signal<number[]>([]);
    clientes = signal<Cliente[]>([]);

    loadClientes(): void {
        this.clienteService.getAll().subscribe((data) => {
            this.clientes.set(data);
        });
    }

    setSelectedIds(ids: number[]): void {
        this.selectedClientIds.set(ids);
    }
}
