import { Component, inject, OnInit, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';

import { Cliente } from '../../models/cliente.model';
import { Lugar } from '../../models/lugar.model';
import { ClienteService } from '../../services/cliente.service';
import { LugarService } from '../../services/lugar.service';
import { ClienteDialogComponent } from './cliente-dialog.component';
import { LugarDialogComponent } from './lugar-dialog.component';

@Component({
    selector: 'app-sidebar',
    standalone: true,
    imports: [
        CommonModule,
        MatListModule,
        MatIconModule,
        MatButtonModule,
        MatDividerModule,
        MatTooltipModule,
        MatDialogModule,
    ],
    templateUrl: './sidebar.component.html',
    styleUrl: './sidebar.component.css',
})
export class SidebarComponent implements OnInit {
    private readonly clienteService = inject(ClienteService);
    private readonly lugarService = inject(LugarService);
    private readonly router = inject(Router);
    private readonly dialog = inject(MatDialog);

    clientes = signal<Cliente[]>([]);
    selectedIds = signal<Set<number>>(new Set());

    // Lugares
    lugares = signal<Lugar[]>([]);

    selectionChanged = output<number[]>();

    ngOnInit(): void {
        this.loadClientes();
        this.loadLugares();
    }

    loadClientes(): void {
        this.clienteService.getAll().subscribe((data) => {
            this.clientes.set(data);
        });
    }

    toggleSelection(id: number): void {
        const current = new Set(this.selectedIds());
        if (current.has(id)) {
            current.delete(id);
        } else {
            current.add(id);
        }
        this.selectedIds.set(current);
        this.selectionChanged.emit(Array.from(current));
    }

    isSelected(id: number): boolean {
        return this.selectedIds().has(id);
    }

    selectAll(): void {
        const allIds = new Set(this.clientes().map((c) => c.id));
        this.selectedIds.set(allIds);
        this.selectionChanged.emit(Array.from(allIds));
    }

    deselectAll(): void {
        this.selectedIds.set(new Set());
        this.selectionChanged.emit([]);
    }

    toggleForm(): void {
        const dialogRef = this.dialog.open(ClienteDialogComponent);
        dialogRef.afterClosed().subscribe((result) => {
            if (!result) return;
            this.clienteService.create(result).subscribe((created) => {
                this.clientes.update((list) => [...list, created]);
            });
        });
    }

    addCliente(): void { }

    navigateToDetail(id: number, event: Event): void {
        event.stopPropagation();
        this.router.navigate(['/cliente', id]);
    }

    // Lugares
    loadLugares(): void {
        this.lugarService.getAll().subscribe((data) => {
            this.lugares.set(data);
        });
    }

    toggleLugarForm(): void {
        const dialogRef = this.dialog.open(LugarDialogComponent);
        dialogRef.afterClosed().subscribe((result) => {
            if (!result) return;
            this.lugarService.create(result as any).subscribe((created) => {
                this.lugares.update((list) => [...list, created]);
            });
        });
    }

    addLugar(): void { }

    deleteLugar(id: number, event: Event): void {
        event.stopPropagation();
        this.lugarService.delete(id).subscribe(() => {
            this.lugares.update((list) => list.filter((l) => l.id !== id));
        });
    }
}
