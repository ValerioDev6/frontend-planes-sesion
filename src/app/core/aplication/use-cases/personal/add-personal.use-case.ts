import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { PersonalRespositoryPort } from '../../../domain/ports/repositories/personal.respository.port';
import { PersonalEntity } from '../../../domain/entities/personal.entity';

@Injectable({
  providedIn: 'root'
})
export class AddPersonalUseCase {

  private _personalrespository  = inject(PersonalRespositoryPort);

  execute( personal: PersonalEntity):Observable<PersonalEntity>{
    return this._personalrespository.addPersonal( personal );
  }
}
