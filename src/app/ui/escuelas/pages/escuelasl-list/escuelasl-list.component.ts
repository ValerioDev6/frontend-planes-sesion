import { Component } from '@angular/core';
import { TableEscuelasComponent } from '../../components/table-escuelas/table-escuelas.component';

@Component({
  selector: 'app-escuelasl-list',
  standalone: true,
  imports: [TableEscuelasComponent],
  template: `<app-table-escuelas></app-table-escuelas>`
})
export default class EscuelaslListComponent {

}
