import { inject, Injectable } from '@angular/core';
import { URL_OBJETIVOS } from '../../../shared/config/config';
import { HttpAdapter } from '../adapters/http/http.adapter';
import { delay, map, Observable } from 'rxjs';
import { ObjetivosEntity } from '../../domain/entities/plan-sesion/objetivos.entity';
import { ObjetivosDto } from '../dto/objetivos.dto';
import { ObjetivosMapper } from '../../domain/mappers/plan-sesion/objetivos.mapper';

@Injectable({
  providedIn: 'root'
})
export class ObjetivosService {

  private endpoint = `${URL_OBJETIVOS}`
  private _httpAdapter = inject(HttpAdapter);

  getObjetivos():Observable<ObjetivosEntity[]>{
    return this._httpAdapter.get<ObjetivosDto[]>(this.endpoint).pipe(
      delay(1000),
      map((apiUsers) => apiUsers.map( ObjetivosMapper.fromDtoToDomain))
    )
  }


  addObjetivos( Objetivos: ObjetivosEntity ):Observable<ObjetivosEntity> {
    const apiUser  = ObjetivosMapper.fromDomainToDto(Objetivos);
    return this._httpAdapter.post<ObjetivosDto>(this.endpoint, apiUser).pipe(
      map(ObjetivosMapper.fromDtoToDomain)
    )
  }

  getObjetivosById( id: string):Observable<ObjetivosEntity>{
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.get<ObjetivosDto>(url).pipe(
      map(ObjetivosMapper.fromDtoToDomain)
    );
  }

  updateObjetivos(Objetivos: ObjetivosEntity): Observable<void> {
    const url = `${this.endpoint}/${Objetivos.id}`;
    const userApi = ObjetivosMapper.fromDomainToDto(Objetivos);
    return this._httpAdapter.put<void>(url, userApi);
  }


  deleteObjetivos( id: string):Observable<void> {
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.delete<void>(url);
  }
}