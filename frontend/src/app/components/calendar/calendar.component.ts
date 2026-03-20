import {
    Component,
    inject,
    signal,
    computed,
    effect,
} from '@angular/core';
import { CommonModule } from '@angular/common';

import { Reunion } from '../../models/reunion.model';
import { ReunionService } from '../../services/reunion.service';
import { ClientStateService } from '../../services/client-state.service';
import { ReunionFormComponent } from '../reunion-form/reunion-form.component';
import { ReunionDetailComponent } from '../reunion-detail/reunion-detail.component';
import { CalendarGridComponent } from '../calendar-grid/calendar-grid.component';
import { CalendarHeaderComponent } from '../calendar-header/calendar-header.component';

@Component({
    selector: 'app-calendar',
    standalone: true,
    imports: [
        CommonModule,
        ReunionFormComponent,
        ReunionDetailComponent,
        CalendarGridComponent,
        CalendarHeaderComponent,
    ],
    templateUrl: './calendar.component.html',
    styleUrl: './calendar.component.css',
})
export class CalendarComponent {
    private readonly reunionService = inject(ReunionService);
    private readonly clientState = inject(ClientStateService);

    selectedClientIds = this.clientState.selectedClientIds;
    clientes = this.clientState.clientes;

    currentDate = signal(new Date());
    reuniones = signal<Reunion[]>([]);
    selectedReunion = signal<Reunion | null>(null);
    showForm = signal(false);
    selectedDate = signal<string | null>(null);

    currentMonthLabel = computed(() => {
        const d = this.currentDate();
        return d.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' });
    });

    constructor() {
        effect(() => {
            const ids = this.selectedClientIds();
            this.loadReuniones(ids);
        });
    }

    loadReuniones(clienteIds: number[]): void {
        if (clienteIds.length === 0) {
            this.reuniones.set([]);
            return;
        }
        this.reunionService.getByClientes(clienteIds).subscribe((data) => {
            this.reuniones.set(data);
        });
    }

    previousMonth(): void {
        const current = this.currentDate();
        this.currentDate.set(new Date(current.getFullYear(), current.getMonth() - 1, 1));
    }

    nextMonth(): void {
        const current = this.currentDate();
        this.currentDate.set(new Date(current.getFullYear(), current.getMonth() + 1, 1));
    }

    goToToday(): void {
        this.currentDate.set(new Date());
    }

    onDayClick(dateStr: string): void {
        this.selectedDate.set(dateStr);
        this.showForm.set(true);
    }

    onReunionClick(reunion: Reunion): void {
        this.selectedReunion.set(reunion);
    }

    closeForm(): void {
        this.showForm.set(false);
        this.selectedDate.set(null);
    }

    closeDetail(): void {
        this.selectedReunion.set(null);
    }

    onReunionCreated(): void {
        this.showForm.set(false);
        this.selectedDate.set(null);
        this.loadReuniones(this.selectedClientIds());
    }

    onReunionDeleted(): void {
        this.selectedReunion.set(null);
        this.loadReuniones(this.selectedClientIds());
    }
}
