import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDividerModule } from '@angular/material/divider';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ConfirmDialogComponent } from './confirm-dialog.component';

import { Cliente } from '../../models/cliente.model';
import { ClienteService } from '../../services/cliente.service';
import { ClientStateService } from '../../services/client-state.service';

@Component({
    selector: 'app-cliente-detail',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        MatCardModule,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule,
        MatIconModule,
        MatCheckboxModule,
        MatDividerModule,
        MatSnackBarModule,
        MatDialogModule,
    ],
    templateUrl: './cliente-detail.component.html',
    styleUrl: './cliente-detail.component.css',
})
export class ClienteDetailComponent implements OnInit {
    private readonly route = inject(ActivatedRoute);
    private readonly router = inject(Router);
    private readonly clienteService = inject(ClienteService);
    private readonly clientState = inject(ClientStateService);
    private readonly snackBar = inject(MatSnackBar);
    private readonly dialog = inject(MatDialog);

    cliente = signal<Cliente | null>(null);
    editCuenta = signal<number>(0);
    editPagado = signal<boolean>(false);

    ngOnInit(): void {
        const id = Number(this.route.snapshot.paramMap.get('id'));
        this.loadCliente(id);
    }

    private loadCliente(id: number): void {
        this.clienteService.getById(id).subscribe((data) => {
            this.cliente.set(data);
            this.editCuenta.set(data.cuenta);
            this.editPagado.set(data.pagado);
        });
    }

    guardarCuenta(): void {
        const c = this.cliente();
        if (!c) return;
        this.clienteService.update(c.id, { ...c, cuenta: this.editCuenta() }).subscribe((updated) => {
            this.cliente.set(updated);
            this.clientState.loadClientes();
            this.snackBar.open('Cuenta actualizada', 'OK', { duration: 2000 });
        });
    }

    togglePagado(): void {
        const c = this.cliente();
        if (!c) return;
        const newPagado = !c.pagado;
        this.clienteService.update(c.id, { ...c, pagado: newPagado }).subscribe((updated) => {
            this.cliente.set(updated);
            this.editPagado.set(updated.pagado);
            this.clientState.loadClientes();
            this.snackBar.open(
                newPagado ? 'Marcado como pagado' : 'Marcado como pendiente',
                'OK',
                { duration: 2000 },
            );
        });
    }

    eliminarCliente(): void {
        const c = this.cliente();
        if (!c) return;

        const dialogRef = this.dialog.open(ConfirmDialogComponent, {
            data: { nombre: `${c.nombre} ${c.apellidos}` },
        });

        dialogRef.afterClosed().subscribe((confirmed) => {
            if (!confirmed) return;
            this.clienteService.delete(c.id).subscribe(() => {
                this.clientState.loadClientes();
                this.snackBar.open('Cliente eliminado', 'OK', { duration: 2000 });
                this.router.navigate(['/']);
            });
        });
    }

    volver(): void {
        this.router.navigate(['/']);
    }
}
