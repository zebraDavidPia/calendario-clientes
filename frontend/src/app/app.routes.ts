import { Routes } from '@angular/router';

import { CalendarComponent } from './components/calendar/calendar.component';
import { ClienteDetailComponent } from './components/cliente-detail/cliente-detail.component';

export const routes: Routes = [
    { path: '', component: CalendarComponent },
    { path: 'cliente/:id', component: ClienteDetailComponent },
];
