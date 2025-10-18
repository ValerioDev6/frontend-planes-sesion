import { Component } from '@angular/core';
import { TablaEstrategiasComponent } from '../../components/tables/tabla-estrategias/tabla-estrategias.component';

@Component({
  selector: 'app-estrategias-list',
  standalone: true,
  imports: [TablaEstrategiasComponent],
  template: `
      <app-tabla-estrategias></app-tabla-estrategias>
  `,
})
export  default class EstrategiasListComponent {

}
