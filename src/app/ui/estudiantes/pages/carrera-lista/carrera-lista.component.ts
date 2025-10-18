import { Component } from '@angular/core';
import { TableCarreraComponent } from '../../components/tables/table-carrera/table-carrera.component';

@Component({
  selector: 'app-carrera-lista',
  standalone: true,
  imports: [TableCarreraComponent],
  template: `

    <app-table-carrera></app-table-carrera>

  `,
})
export default class CarreraListaComponent {

}
