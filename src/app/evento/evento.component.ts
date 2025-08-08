import { Component } from '@angular/core';
import { LugarEventoComponent } from "./components/lugar-evento/lugar-evento.component";
import { PresentacionComponent } from "./components/presentacion/presentacion.component";

@Component({
  selector: 'app-evento',
  standalone: true,
  imports: [LugarEventoComponent, PresentacionComponent],
  templateUrl: './evento.component.html',
  styleUrl: './evento.component.scss'
})
export class EventoComponent {

}
