import { Component } from '@angular/core';
import { TableSemestreComponent } from '../../components/tables/table-semestre/table-semestre.component';

@Component({
  selector: 'app-semestre-lista',
  standalone: true,
  imports: [TableSemestreComponent],
  template: `
      <app-table-semestre></app-table-semestre>
  `,
})
export default class SemestreListaComponent {

}
