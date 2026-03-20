import { Component, input, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
    selector: 'calendar-header',
    standalone: true,
    imports: [MatButtonModule, MatIconModule, MatTooltipModule],
    templateUrl: './calendar-header.component.html',
    styleUrl: './calendar-header.component.css',
})
export class CalendarHeaderComponent {
    currentMonthLabel = input.required<string>();

    previousMonth = output<void>();
    nextMonth = output<void>();
    goToToday = output<void>();
}