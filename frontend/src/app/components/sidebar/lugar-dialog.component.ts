import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
    selector: 'app-lugar-dialog',
    standalone: true,
    imports: [
        FormsModule,
        MatDialogModule,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule,
        MatIconModule,
    ],
    template: `
        <h2 mat-dialog-title>Nuevo lugar</h2>
        <mat-dialog-content>
            <div class="form-fields">
                <mat-form-field appearance="outline">
                    <mat-label>Nombre</mat-label>
                    <input matInput [ngModel]="nombre()" (ngModelChange)="nombre.set($event)" name="nombre" required />
                </mat-form-field>

                <mat-form-field appearance="outline">
                    <mat-label>Direcci\u00F3n</mat-label>
                    <input matInput [ngModel]="direccion()" (ngModelChange)="direccion.set($event)" name="direccion" required />
                </mat-form-field>

                <div class="horario-row">
                    <mat-form-field appearance="outline">
                        <mat-label>Apertura</mat-label>
                        <input matInput type="time" [ngModel]="apertura()" (ngModelChange)="apertura.set($event)" name="apertura" required />
                    </mat-form-field>
                    <mat-form-field appearance="outline">
                        <mat-label>Cierre</mat-label>
                        <input matInput type="time" [ngModel]="cierre()" (ngModelChange)="cierre.set($event)" name="cierre" required />
                    </mat-form-field>
                </div>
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
        .horario-row {
            display: flex;
            gap: 8px;
        }
        .horario-row mat-form-field {
            flex: 1;
        }
    `],
})
export class LugarDialogComponent {
    private readonly dialogRef = inject(MatDialogRef<LugarDialogComponent>);

    nombre = signal('');
    direccion = signal('');
    apertura = signal('08:00');
    cierre = signal('20:00');

    onSave(): void {
        if (!this.nombre() || !this.direccion()) return;
        this.dialogRef.close({
            nombre: this.nombre(),
            direccion: this.direccion(),
            horario_apertura: this.apertura(),
            horario_cierre: this.cierre(),
        });
    }
}
