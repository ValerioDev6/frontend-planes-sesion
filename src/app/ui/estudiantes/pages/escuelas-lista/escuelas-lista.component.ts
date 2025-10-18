import { Component } from '@angular/core';
import { TableEscuelasComponent } from '../../components/tables/table-escuelas/table-escuelas.component';

@Component({
  selector: 'app-escuelas-lista',
  standalone: true,
  imports: [TableEscuelasComponent],
  template: `
    <app-table-escuelas></app-table-escuelas>
  `,
})
export default class EscuelasListaComponent {

}
