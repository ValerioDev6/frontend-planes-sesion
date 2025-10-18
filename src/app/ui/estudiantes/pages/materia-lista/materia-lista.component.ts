import { Component } from '@angular/core';
import { TableMateriaComponent } from '../../components/tables/table-materia/table-materia.component';

@Component({
  selector: 'app-materia-lista',
  standalone: true,
  imports: [TableMateriaComponent],
  template: `

    <app-table-materia></app-table-materia>

  `,
})
export default class MateriaListaComponent {

}
