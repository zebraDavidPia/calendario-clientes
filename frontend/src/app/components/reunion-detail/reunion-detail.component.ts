import { Component, inject, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { Reunion } from '../../models/reunion.model';
import { ReunionService } from '../../services/reunion.service';

@Component({
    selector: 'app-reunion-detail',
    standalone: true,
    imports: [CommonModule, MatButtonModule, MatIconModule],
    templateUrl: './reunion-detail.component.html',
    styleUrl: './reunion-detail.component.css',
})
export class ReunionDetailComponent {
    private readonly reunionService = inject(ReunionService);

    reunion = input.required<Reunion>();

    close = output<void>();
    deleted = output<void>();

    onClose(): void {
        this.close.emit();
    }

    onDelete(): void {
        this.reunionService.delete(this.reunion().id).subscribe(() => {
            this.deleted.emit();
        });
    }

    onOverlayClick(event: Event): void {
        if ((event.target as HTMLElement).classList.contains('modal-overlay')) {
            this.onClose();
        }
    }
}
