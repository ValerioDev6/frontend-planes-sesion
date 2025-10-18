import { Injectable, inject } from '@angular/core';
import { UserRespositoryPort } from '../../../domain/ports/repositories/user.repository.port';
import { UserEntity } from '../../../domain/entities/user.entity';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UpdateUserUseCase{

  private _userRepository = inject(UserRespositoryPort);

  execute(user: UserEntity): Observable<void> {
    return this._userRepository.updateUser( user );
  }
}
