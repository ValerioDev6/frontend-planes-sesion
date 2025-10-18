import { Component } from '@angular/core';
import { TableTemaComponent } from '../../components/tables/table-tema/table-tema.component';

@Component({
  selector: 'app-tema-lista',
  standalone: true,
  imports: [TableTemaComponent],
  template: `
    <app-table-tema></app-table-tema>
  `
})
export default class TemaListaComponent {

}
