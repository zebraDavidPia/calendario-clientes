import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCheckboxModule } from '@angular/material/checkbox';

@Component({
    selector: 'app-cliente-dialog',
    standalone: true,
    imports: [
        FormsModule,
        MatDialogModule,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule,
        MatIconModule,
        MatCheckboxModule,
    ],
    template: `
        <h2 mat-dialog-title>Nuevo cliente</h2>
        <mat-dialog-content>
            <div class="form-fields">
                <mat-form-field appearance="outline">
                    <mat-label>Nombre</mat-label>
                    <input matInput [ngModel]="nombre()" (ngModelChange)="nombre.set($event)" name="nombre" required />
                </mat-form-field>

                <mat-form-field appearance="outline">
                    <mat-label>Apellidos</mat-label>
                    <input matInput [ngModel]="apellidos()" (ngModelChange)="apellidos.set($event)" name="apellidos" required />
                </mat-form-field>

                <mat-form-field appearance="outline">
                    <mat-label>Cuenta (\u20AC)</mat-label>
                    <input matInput type="number" [ngModel]="cuenta()" (ngModelChange)="cuenta.set($event)" name="cuenta" step="0.01" />
                    <span matTextPrefix>\u20AC&nbsp;</span>
                </mat-form-field>

                <mat-checkbox [ngModel]="pagado()" (ngModelChange)="pagado.set($event)" name="pagado">
                    Pagado
                </mat-checkbox>
            </div>
        </mat-dialog-content>
        <mat-dialog-actions align="end">
            <button mat-button mat-dialog-close>Cancelar</button>
            <button mat-flat-button color="primary" (click)="onSave()">
                <mat-icon>save</mat-icon> Guardar
            </button>
        </mat-dialog-actions>
    `,
    styles: [`
        .form-fields {
            display: flex;
            flex-direction: column;
            gap: 4px;
            min-width: 400px;
            padding-top: 20px;
        }
        .form-fields mat-form-field {
            width: 100%;
        }
    `],
})
export class ClienteDialogComponent {
    private readonly dialogRef = inject(MatDialogRef<ClienteDialogComponent>);

    nombre = signal('');
    apellidos = signal('');
    cuenta = signal(0);
    pagado = signal(false);

    onSave(): void {
        if (!this.nombre() || !this.apellidos()) return;
        this.dialogRef.close({
            nombre: this.nombre(),
            apellidos: this.apellidos(),
            cuenta: this.cuenta(),
            pagado: this.pagado(),
        });
    }
}
