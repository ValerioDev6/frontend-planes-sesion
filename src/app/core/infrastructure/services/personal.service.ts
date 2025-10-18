import { Injectable, inject } from '@angular/core';
import { URL_PERSONAL } from '../../../shared/config/config';
import { HttpAdapter } from '../adapters/http/http.adapter';
import { Observable, delay, map } from 'rxjs';
import { PersonalEntity } from '../../domain/entities/personal.entity';
import { PersonalDto } from '../dto/personal.dto';
import { PersonalMapper } from '../../domain/mappers/personal.mapper';

@Injectable({
  providedIn: 'root'
})
export class PersonalService {

  private endpoint = `${URL_PERSONAL}`;
  private _httpAdapter = inject(HttpAdapter);

  getPersonals():Observable<PersonalEntity[]> {
    return this._httpAdapter.get<PersonalDto[]>(`${this.endpoint}`).pipe(
      delay(1000),
      map( (apiPersonal) => apiPersonal.map( PersonalMapper.fromDtoToDomain ))
    );
  }

  addPersonal( personal: PersonalEntity):Observable<PersonalEntity> {
    const apiPersonal = PersonalMapper.fromDomainToDto( personal);
    return this._httpAdapter.post<PersonalDto>(this.endpoint, apiPersonal).pipe(
      map(PersonalMapper.fromDtoToDomain)
    );
  }

  gerPersonalById( id:string):Observable<PersonalEntity >{
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.get<PersonalDto>(url).pipe(
      map(PersonalMapper.fromDtoToDomain)
    )
  }

  updatePersonal( personal: PersonalEntity): Observable<void> {
    const url = `${this.endpoint}/${personal.id}`;
    const personalApi = PersonalMapper.fromDomainToDto(personal);
    return this._httpAdapter.put<void>(url, personalApi );
  }

  deletePersonal( id: string):Observable<void> {
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.delete<void>(url);
  }

}