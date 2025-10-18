import { Component } from '@angular/core';
import { TableUsersComponent } from '../../components/table-users/table-users.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [ TableUsersComponent, CommonModule],
  template: `

    <h2>HOLA mundo locos</h2>

  `,
})
export default class UserListComponent    {



}
