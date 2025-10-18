import { Component } from '@angular/core';
import { TablaMediosComponent } from '../../components/tables/tabla-medios/tabla-medios.component';

@Component({
  selector: 'app-medios-list',
  standalone: true,
  imports: [TablaMediosComponent],
  template: `
      <app-tabla-medios></app-tabla-medios>
  `,
})
export default class MediosListComponent {

}
