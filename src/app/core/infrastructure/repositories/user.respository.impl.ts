import { Injectable, inject } from '@angular/core';
import { UserRespositoryPort } from '../../domain/ports/repositories/user.repository.port';
import { Observable } from 'rxjs';
import { UserEntity } from '../../domain/entities/user.entity';
import { UserService } from '../services/user.service';

@Injectable({
  providedIn: 'root'
})
export class UserRespositoryImpl implements UserRespositoryPort{


  private _userService = inject(UserService);


  getUserById(id: string): Observable<UserEntity> {
     return this._userService.getUserById(id);
  }
  getUsers(): Observable<UserEntity[]> {
    return this._userService.getUsers();
  }
  addUser(user: UserEntity): Observable<UserEntity> {
    return this._userService.addUser(user);
  }
  updateUser(user: UserEntity): Observable<void> {
    return this._userService.updateUser(user);
  }
  deleteUser(id: string): Observable<void> {
    return this._userService.deleteUser(id)
  }
}
