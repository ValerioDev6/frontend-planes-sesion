import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { PersonalRespositoryPort } from '../../../domain/ports/repositories/personal.respository.port';
import { PersonalEntity } from '../../../domain/entities/personal.entity';

@Injectable({
  providedIn: 'root'
})
export class UpdatePersonalUseCase {

  private _personalRepository = inject(PersonalRespositoryPort)

  execute( personal: PersonalEntity) :Observable<void>{
    return this._personalRepository.updatePersonal( personal );
  }
}
