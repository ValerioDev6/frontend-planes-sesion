import { Component } from '@angular/core';
import { TablaMetodologiasComponent } from '../../components/tables/tabla-metodologias/tabla-metodologias.component';

@Component({
  selector: 'app-metodologias-list',
  standalone: true,
  imports: [TablaMetodologiasComponent],
  template: `
    <app-tabla-metodologias></app-tabla-metodologias>
  `,
})
export default class MetodologiasListComponent {

}
