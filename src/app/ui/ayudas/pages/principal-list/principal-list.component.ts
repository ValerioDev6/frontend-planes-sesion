import { Component } from '@angular/core';
import { TablaPrincipalComponent } from '../../components/tables/tabla-principal/tabla-principal.component';

@Component({
  selector: 'app-principal-list',
  standalone: true,
  imports: [TablaPrincipalComponent],
  template: '<app-tabla-principal></app-tabla-principal>',
})
export default class PrincipalListComponent {

}
