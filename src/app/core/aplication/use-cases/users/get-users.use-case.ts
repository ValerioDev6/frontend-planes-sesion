

import { Injectable, inject } from '@angular/core';
import { UserRespositoryPort } from '../../../domain/ports/repositories/user.repository.port';
import { Observable } from 'rxjs';
import { UserEntity } from '../../../domain/entities/user.entity';

@Injectable({
  providedIn: 'root'
})
export class GetUserUseCase {

  private _userRepository = inject(UserRespositoryPort);

  execute():Observable<UserEntity[]> {
    return this._userRepository.getUsers();
  }

}
