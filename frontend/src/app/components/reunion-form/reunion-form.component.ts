import { Component, inject, input, output, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

import { Cliente } from '../../models/cliente.model';
import { Lugar } from '../../models/lugar.model';
import { ReunionService } from '../../services/reunion.service';
import { LugarService } from '../../services/lugar.service';

@Component({
    selector: 'app-reunion-form',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        MatFormFieldModule,
        MatInputModule,
        MatSelectModule,
        MatButtonModule,
        MatIconModule,
        MatSnackBarModule,
    ],
    templateUrl: './reunion-form.component.html',
    styleUrl: './reunion-form.component.css',
})
export class ReunionFormComponent implements OnInit {
    private readonly reunionService = inject(ReunionService);
    private readonly lugarService = inject(LugarService);
    private readonly snackBar = inject(MatSnackBar);

    fecha = input.required<string>();
    clientes = input.required<Cliente[]>();

    close = output<void>();
    created = output<void>();

    hora = signal('09:00');
    lugarId = signal<number | null>(null);
    descripcion = signal('');
    clienteId = signal<number | null>(null);
    lugares = signal<Lugar[]>([]);
    horarioWarning = signal<string | null>(null);

    ngOnInit(): void {
        this.lugarService.getByFecha(this.fecha()).subscribe((data) => {
            this.lugares.set(data);
        });
    }

    onLugarChange(id: number): void {
        this.lugarId.set(id);
        this.checkHorario();
    }

    onHoraChange(hora: string): void {
        this.hora.set(hora);
        this.checkHorario();
    }

    private checkHorario(): void {
        const lugar = this.lugares().find((l) => l.id === this.lugarId());
        const hora = this.hora();
        if (!lugar || !hora) {
            this.horarioWarning.set(null);
            return;
        }

        if (lugar.disponible === false) {
            this.horarioWarning.set(`${lugar.nombre} ya está reservado para este día.`);
            return;
        }

        if (!(hora >= lugar.horario_apertura && hora < lugar.horario_cierre)) {
            this.horarioWarning.set(
                `Fuera de horario: ${lugar.nombre} abre de ${lugar.horario_apertura.substring(0, 5)} a ${lugar.horario_cierre.substring(0, 5)}.`,
            );
            return;
        }

        this.horarioWarning.set(null);
    }

    onSubmit(): void {
        const cId = this.clienteId();
        const lId = this.lugarId();
        if (!cId || !lId) return;

        if (this.horarioWarning()) {
            this.snackBar.open(this.horarioWarning()!, 'OK', { duration: 4000 });
            return;
        }

        this.reunionService
            .create({
                fecha: this.fecha(),
                hora: this.hora(),
                lugar: lId,
                descripcion: this.descripcion(),
                cliente: cId,
            })
            .subscribe({
                next: () => this.created.emit(),
                error: (err) => {
                    const msg = err.error?.hora?.[0] || err.error?.lugar?.[0] || 'Error al crear la reunión';
                    this.snackBar.open(msg, 'OK', { duration: 4000 });
                },
            });
    }

    onClose(): void {
        this.close.emit();
    }

    onOverlayClick(event: Event): void {
        if ((event.target as HTMLElement).classList.contains('modal-overlay')) {
            this.onClose();
        }
    }
}
