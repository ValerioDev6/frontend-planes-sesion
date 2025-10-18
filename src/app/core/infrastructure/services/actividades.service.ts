import { inject, Injectable } from '@angular/core';
import { URL_ACTIVIDADES } from '../../../shared/config/config';
import { HttpAdapter } from '../adapters/http/http.adapter';
import { delay, map, Observable } from 'rxjs';
import { ActividadesEntity } from '../../domain/entities/plan-sesion/actividades.entity';
import { ActividadesDto } from '../dto/actividades.dto';
import { ActividadesMapper } from '../../domain/mappers/plan-sesion/actividades.mapper';

@Injectable({
  providedIn: 'root'
})
export class ActividadesService {

  private endpoint = `${URL_ACTIVIDADES}`
  private _httpAdapter = inject(HttpAdapter);

  getActividades():Observable<ActividadesEntity[]>{
    return this._httpAdapter.get<ActividadesDto[]>(this.endpoint).pipe(
      delay(1000),
      map((apiUsers) => apiUsers.map( ActividadesMapper.fromDtoToDomain))
    )
  }

  addActividades( Actividades: ActividadesEntity ):Observable<ActividadesEntity> {
    const apiUser  = ActividadesMapper.fromDomainToDto(Actividades);
    return this._httpAdapter.post<ActividadesDto>(this.endpoint, apiUser).pipe(
      map(ActividadesMapper.fromDtoToDomain)
    )
  }

  getActividadesById( id: string):Observable<ActividadesEntity>{
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.get<ActividadesDto>(url).pipe(
      map(ActividadesMapper.fromDtoToDomain)
    );
  }

  updateActividades(Actividades: ActividadesEntity): Observable<void> {
    const url = `${this.endpoint}/${Actividades.id}`;
    const userApi = ActividadesMapper.fromDomainToDto(Actividades);
    return this._httpAdapter.put<void>(url, userApi);
  }


  deleteActividades( id: string):Observable<void> {
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.delete<void>(url);
  }
}