import { inject, Injectable } from '@angular/core';
import { URL_TEMAS } from '../../../shared/config/config';
import { HttpAdapter } from '../adapters/http/http.adapter';
import { TemasEntity } from '../../domain/entities/temas.entity';
import { TemaDto } from '../dto/temas.dto';
import { delay, map, Observable } from 'rxjs';
import { TemasMapper } from '../../domain/mappers/temas.mapper';

@Injectable({
  providedIn: 'root'
})
export class TemasService {

  private endpoint = `${URL_TEMAS}`
  private _httpAdapter = inject(HttpAdapter);

  getTemas():Observable<TemasEntity[]>{
    return this._httpAdapter.get<TemaDto[]>(this.endpoint).pipe(
      delay(1000),
      map((apiUsers) => apiUsers.map( TemasMapper.fromDtoToDomain))
    )
  }


  addTemas( Temas: TemasEntity ):Observable<TemasEntity> {
    const apiUser  = TemasMapper.fromDomainToDto(Temas);
    return this._httpAdapter.post<TemaDto>(this.endpoint, apiUser).pipe(
      map(TemasMapper.fromDtoToDomain)
    )
  }

  getTemasById( id: string):Observable<TemasEntity>{
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.get<TemaDto>(url).pipe(
      map(TemasMapper.fromDtoToDomain)
    );
  }

  updateTemas(Temas: TemasEntity): Observable<void> {
    const url = `${this.endpoint}/${Temas.id}`;
    const userApi = TemasMapper.fromDomainToDto(Temas);
    return this._httpAdapter.put<void>(url, userApi);
  }


  deleteTemas( id: string):Observable<void> {
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.delete<void>(url);
  }

}