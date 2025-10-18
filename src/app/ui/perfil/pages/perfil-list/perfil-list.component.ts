import { Component } from '@angular/core';
import { TablaPerfilComponent } from '../../components/tabla-perfil/tabla-perfil.component';

@Component({
  selector: 'app-perfil-list',
  standalone: true,
  imports: [TablaPerfilComponent],
  template: `
      <app-tabla-perfil></app-tabla-perfil>

  `,
})
export default class PerfilListComponent {

}
