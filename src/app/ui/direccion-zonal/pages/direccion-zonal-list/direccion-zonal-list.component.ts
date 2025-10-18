import { Component } from '@angular/core';
import { DireccionZonalTableComponent } from '../../components/direccion-zonal-table/direccion-zonal-table.component';

@Component({
  selector: 'app-direccion-zonal-list',
  standalone: true,
  imports: [DireccionZonalTableComponent],
  template: `
  <app-direccion-zonal-table></app-direccion-zonal-table>
`,
})
export default class DireccionZonalListComponent {

}
