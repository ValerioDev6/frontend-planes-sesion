import { Injectable, inject } from '@angular/core';
import { UserRespositoryPort } from '../../../domain/ports/repositories/user.repository.port';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class deleteUserUseCase {

  private _userRespository  = inject(UserRespositoryPort);

  execute(userId: string): Observable<void>{
    return this._userRespository.deleteUser(userId);
  }

}
