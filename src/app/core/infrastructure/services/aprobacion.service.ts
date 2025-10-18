import { inject, Injectable } from '@angular/core';
import { URL_APROBACION } from '../../../shared/config/config';
import { HttpAdapter } from '../adapters/http/http.adapter';
import { delay, map, Observable } from 'rxjs';
import { AprobacionEntity } from '../../domain/entities/aprobacion.entity';
import { AprobacionDto } from '../dto/aprobacion.dto';
import { AprobacionMapper } from '../../domain/mappers/aprobacion.mapper';

@Injectable({
  providedIn: 'root'
})
export class AprobacionService {
  private endpoint = `${URL_APROBACION}`

  private _httpAdapter = inject(HttpAdapter);

  getAprobaciones():Observable<AprobacionEntity[]>{
    return this._httpAdapter.get<AprobacionDto[]>(this.endpoint).pipe(
      delay(1000),
      map((apiUsers) => apiUsers.map( AprobacionMapper.fromDtoToDomain))
    )
  }

  addAprobacion( Aprobacion: AprobacionEntity ):Observable<AprobacionEntity> {
    const apiUser  = AprobacionMapper.fromDomainToDto(Aprobacion);
    return this._httpAdapter.post<AprobacionDto>(this.endpoint, apiUser).pipe(
      map(AprobacionMapper.fromDtoToDomain)
    )
  }

  getAprobacionById( id: string):Observable<AprobacionEntity>{
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.get<AprobacionDto>(url).pipe(
      map(AprobacionMapper.fromDtoToDomain)
    );
  }

  updateAprobacion(Aprobacion: AprobacionEntity): Observable<void> {
    const url = `${this.endpoint}/${Aprobacion.id}`;
    const userApi = AprobacionMapper.fromDomainToDto(Aprobacion);
    return this._httpAdapter.put<void>(url, userApi);
  }


  deleteAprobacion( id: string):Observable<void> {
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.delete<void>(url);
  }
}