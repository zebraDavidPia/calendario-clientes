import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';

@Component({
    selector: 'app-confirm-dialog',
    standalone: true,
    imports: [MatDialogModule, MatButtonModule],
    template: `
        <h2 mat-dialog-title>Confirmar eliminaci\u00f3n</h2>
        <mat-dialog-content>
            \u00bfEliminar a <strong>{{ data.nombre }}</strong>? Esta acci\u00f3n no se puede deshacer.
        </mat-dialog-content>
        <mat-dialog-actions align="end">
            <button mat-button mat-dialog-close>Cancelar</button>
            <button mat-flat-button color="warn" [mat-dialog-close]="true">Eliminar</button>
        </mat-dialog-actions>
    `,
})
export class ConfirmDialogComponent {
    readonly data = inject<{ nombre: string }>(MAT_DIALOG_DATA);
}
