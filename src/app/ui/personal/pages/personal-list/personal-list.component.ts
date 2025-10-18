import { Component } from '@angular/core';
import { TablePersonalComponent } from '../../components/table-personal/table-personal.component';

@Component({
  selector: 'app-personal-list',
  standalone: true,
  imports: [TablePersonalComponent],
  template: `
    <app-table-personal></app-table-personal>
  `,
})
export default class PersonalListComponent {

}
