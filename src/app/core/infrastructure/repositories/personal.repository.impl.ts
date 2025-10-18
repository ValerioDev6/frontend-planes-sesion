import { Injectable, inject } from '@angular/core';
import { PersonalRespositoryPort } from '../../domain/ports/repositories/personal.respository.port';
import { Observable } from 'rxjs';
import { PersonalEntity } from '../../domain/entities/personal.entity';
import { PersonalService } from '../services/personal.service';

@Injectable({
  providedIn: 'root'
})
export class PersonalRespositoryImpl implements PersonalRespositoryPort {
  private _personalService = inject(PersonalService);


  getPersonals(): Observable<PersonalEntity[]> {
    return this._personalService.getPersonals();
  }
  addPersonal(personal: PersonalEntity): Observable<PersonalEntity> {
    return this._personalService.addPersonal( personal );
  }
  updatePersonal(personal: PersonalEntity): Observable<void> {
    return this._personalService.updatePersonal( personal );
  }
  deletePersonal(id: string): Observable<void> {
    return this._personalService.deletePersonal( id );
  }
  getPersonalById(id: string): Observable<PersonalEntity> {
    return this._personalService.gerPersonalById( id );
  }
}