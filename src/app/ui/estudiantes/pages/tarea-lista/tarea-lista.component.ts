import { Component } from '@angular/core';
import { TableTareaComponent } from '../../components/tables/table-tarea/table-tarea.component';

@Component({
  selector: 'app-tarea-lista',
  standalone: true,
  imports: [TableTareaComponent],
  template: `<app-table-tarea></app-table-tarea>`,
})
export default class TareaListaComponent {

}
