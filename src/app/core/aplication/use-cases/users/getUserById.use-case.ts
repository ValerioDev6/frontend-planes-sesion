

import { Injectable, inject } from '@angular/core';
import { UserRespositoryPort } from '../../../domain/ports/repositories/user.repository.port';
import { Observable } from 'rxjs';
import { UserEntity } from '../../../domain/entities/user.entity';

@Injectable({
  providedIn: 'root'
})
export class GetUserByIdUseCase {

  private _userRepository = inject(UserRespositoryPort);

  execute( id: string ): Observable<UserEntity>{
    return this._userRepository.getUserById(id);
  }
}
