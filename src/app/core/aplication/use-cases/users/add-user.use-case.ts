


import { Injectable, inject } from '@angular/core';
import { UserRespositoryPort } from '../../../domain/ports/repositories/user.repository.port';
import { UserEntity } from '../../../domain/entities/user.entity';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AddUserUsecase {

  private _userRespository = inject(UserRespositoryPort);

  execute( user: UserEntity):Observable<UserEntity>{
    return this._userRespository.addUser( user );
  }

}
