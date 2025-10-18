import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { PersonalRespositoryPort } from '../../../domain/ports/repositories/personal.respository.port';
import { PersonalEntity } from '../../../domain/entities/personal.entity';

@Injectable({
  providedIn: 'root'
})
export class GetPersonalByIdUseCase {

  private _personalRespository  = inject(PersonalRespositoryPort);

  execute( id: string):Observable<PersonalEntity>{
    return this._personalRespository.getPersonalById( id );
  }
}
