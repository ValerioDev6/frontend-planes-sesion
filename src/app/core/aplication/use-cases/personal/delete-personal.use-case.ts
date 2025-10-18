import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { PersonalRespositoryPort } from '../../../domain/ports/repositories/personal.respository.port';

@Injectable({
  providedIn: 'root'
})
export class DeltePersonalUseCase {

  private _personalRepository = inject(PersonalRespositoryPort);
  execute( personalId: string):Observable<void> {
    return this._personalRepository.deletePersonal( personalId );
  }

}
