import { Injectable, inject } from '@angular/core';
import { URL_ESCUELAS } from '../../../shared/config/config';
import { HttpAdapter } from '../adapters/http/http.adapter';
import { Observable, delay, map } from 'rxjs';
import { EscuelaEntity } from '../../domain/entities/escuela.entity';
import { EscuelaDto } from '../dto/escuela.dto';
import { EscuelaMapper } from '../../domain/mappers/escuela.mapper';

@Injectable({
  providedIn: 'root'
})
export class EscuelasService {
  private endpoint = `${URL_ESCUELAS}`

  private _httpAdapter = inject(HttpAdapter);

  getEscuelas():Observable<EscuelaEntity[]>{
    return this._httpAdapter.get<EscuelaDto[]>(this.endpoint).pipe(
      delay(1000),
      map((apiUsers) => apiUsers.map( EscuelaMapper.fromDtoToDomain))
    )
  }


  addEscuela( user: EscuelaEntity ):Observable<EscuelaEntity> {
    const apiUser  = EscuelaMapper.fromDomainToDto(user);
    return this._httpAdapter.post<EscuelaDto>(this.endpoint, apiUser).pipe(
      map(EscuelaMapper.fromDtoToDomain)
    )
  }

  getEscuelaById( id: string):Observable<EscuelaEntity>{
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.get<EscuelaDto>(url).pipe(
      map(EscuelaMapper.fromDtoToDomain)
    );
  }

  updateEscuela(user: EscuelaEntity): Observable<void> {
    const url = `${this.endpoint}/${user.id}`;
    const userApi = EscuelaMapper.fromDomainToDto(user);
    return this._httpAdapter.put<void>(url, userApi);
  }


  deleteEscuela( id: string):Observable<void> {
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.delete<void>(url);
  }

}
