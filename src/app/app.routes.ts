import { Routes } from '@angular/router';
import { EventoComponent } from './evento/evento.component';

export const routes: Routes = [
    { path: '', redirectTo: 'presentación', pathMatch: 'full' },
    { path: 'presentación', component: EventoComponent },
];

