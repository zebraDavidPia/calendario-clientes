import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { SidebarComponent } from './components/sidebar/sidebar.component';
import { ClientStateService } from './services/client-state.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [SidebarComponent, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  private readonly clientState = inject(ClientStateService);

  ngOnInit(): void {
    this.clientState.loadClientes();
  }

  onSelectionChanged(ids: number[]): void {
    this.clientState.setSelectedIds(ids);
    this.clientState.loadClientes();
  }
}
