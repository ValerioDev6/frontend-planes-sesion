

import { Injectable, inject } from '@angular/core';
import { URL_USER_ALL } from '../../../shared/config/config';
import { HttpAdapter } from '../adapters/http/http.adapter';
import { Observable, delay, map } from 'rxjs';
import { UserEntity } from '../../domain/entities/user.entity';
import { UserDto } from '../dto/user.dto';
import { UserMapper } from '../../domain/mappers/user.mappper';

@Injectable({
  providedIn: 'root'
})
export class UserService {


  private endpoint = `${URL_USER_ALL}`

  private _httpAdapter = inject(HttpAdapter);

  getUsers():Observable<UserEntity[]>{
    return this._httpAdapter.get<UserDto[]>(this.endpoint).pipe(
      delay(1000),
      map((apiUsers) => apiUsers.map( UserMapper.fromDtoToDomain))
    )
  }


  addUser( user: UserEntity ):Observable<UserEntity> {
    const apiUser  = UserMapper.fromDomainToDto(user);
    return this._httpAdapter.post<UserDto>(this.endpoint, apiUser).pipe(
      map(UserMapper.fromDtoToDomain)
    )
  }

  getUserById( id: string):Observable<UserEntity>{
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.get<UserDto>(url).pipe(
      map(UserMapper.fromDtoToDomain)
    );
  }

  updateUser(user: UserEntity): Observable<void> {
    const url = `${this.endpoint}/${user.id}`;
    const userApi = UserMapper.fromDomainToDto(user);
    return this._httpAdapter.put<void>(url, userApi);
  }


  deleteUser( id: string):Observable<void> {
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.delete<void>(url);
  }

}
