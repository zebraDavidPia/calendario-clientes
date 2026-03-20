import { Component, computed, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTooltipModule } from '@angular/material/tooltip';

import { CalendarDay } from '../../models/calendar.model';
import { Reunion } from '../../models/reunion.model';

@Component({
    selector: 'calendar-grid',
    standalone: true,
    imports: [CommonModule, MatTooltipModule],
    templateUrl: './calendar-grid.component.html',
    styleUrl: './calendar-grid.component.css',
})
export class CalendarGridComponent {
    currentDate = input.required<Date>();
    reuniones = input.required<Reunion[]>();

    dayClick = output<string>();
    reunionClick = output<Reunion>();

    weekDays = ['Lun', 'Mar', 'Mi\u00e9', 'Jue', 'Vie', 'S\u00e1b', 'Dom'];

    calendarDays = computed<CalendarDay[]>(() => {
        const current = this.currentDate();
        const year = current.getFullYear();
        const month = current.getMonth();
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);

        let startDayOfWeek = firstDay.getDay();
        startDayOfWeek = startDayOfWeek === 0 ? 6 : startDayOfWeek - 1;

        const days: CalendarDay[] = [];
        const today = new Date();

        for (let i = startDayOfWeek - 1; i >= 0; i--) {
            const date = new Date(year, month, -i);
            days.push({
                date,
                isCurrentMonth: false,
                isToday: this.isSameDay(date, today),
                reuniones: this.getReunionesForDate(date),
            });
        }

        for (let d = 1; d <= lastDay.getDate(); d++) {
            const date = new Date(year, month, d);
            days.push({
                date,
                isCurrentMonth: true,
                isToday: this.isSameDay(date, today),
                reuniones: this.getReunionesForDate(date),
            });
        }

        const remaining = 7 - (days.length % 7);
        if (remaining < 7) {
            for (let i = 1; i <= remaining; i++) {
                const date = new Date(year, month + 1, i);
                days.push({
                    date,
                    isCurrentMonth: false,
                    isToday: this.isSameDay(date, today),
                    reuniones: this.getReunionesForDate(date),
                });
            }
        }

        return days;
    });
    private isSameDay(a: Date, b: Date): boolean {
        return (
            a.getFullYear() === b.getFullYear() &&
            a.getMonth() === b.getMonth() &&
            a.getDate() === b.getDate()
        );
    }
    private getReunionesForDate(date: Date): Reunion[] {
        const dateStr = this.formatDate(date);
        return this.reuniones().filter((r) => r.fecha === dateStr);
    }
    private formatDate(date: Date): string {
        const y = date.getFullYear();
        const m = String(date.getMonth() + 1).padStart(2, '0');
        const d = String(date.getDate()).padStart(2, '0');
        return `${y}-${m}-${d}`;
    }
    onReunionClick(reunion: Reunion, event: Event): void {
        event.stopPropagation();
        this.reunionClick.emit(reunion);
    }
    onDayClick(day: CalendarDay): void {
        this.dayClick.emit(this.formatDate(day.date));
    }
}