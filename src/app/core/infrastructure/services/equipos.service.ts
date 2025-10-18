import { inject, Injectable } from '@angular/core';
import { URL_EQUIPOS } from '../../../shared/config/config';
import { HttpAdapter } from '../adapters/http/http.adapter';
import { delay, map, Observable } from 'rxjs';
import { EquiposEntity } from '../../domain/entities/recursos/equipos.entity';
import { EquiposDto } from '../dto/recursos/equipos.dto';
import { EquiposMapper } from '../../domain/mappers/recursos/equipos.mapper';

@Injectable({
  providedIn: 'root'
})
export class EquiposService {

  private endpoint = `${URL_EQUIPOS}`
  private _httpAdapter = inject(HttpAdapter);

  getEquipos():Observable<EquiposEntity[]>{
    return this._httpAdapter.get<EquiposDto[]>(this.endpoint).pipe(
      delay(1000),
      map((apiUsers) => apiUsers.map( EquiposMapper.fromDtoToDomain))
    )
  }


  addEquipos( Equipos: EquiposEntity ):Observable<EquiposEntity> {
    const apiUser  = EquiposMapper.fromDomainToDto(Equipos);
    return this._httpAdapter.post<EquiposDto>(this.endpoint, apiUser).pipe(
      map(EquiposMapper.fromDtoToDomain)
    )
  }

  getEquiposById( id: string):Observable<EquiposEntity>{
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.get<EquiposDto>(url).pipe(
      map(EquiposMapper.fromDtoToDomain)
    );
  }

  updateEquipos(Equipos: EquiposEntity): Observable<void> {
    const url = `${this.endpoint}/${Equipos.id}`;
    const userApi = EquiposMapper.fromDomainToDto(Equipos);
    return this._httpAdapter.put<void>(url, userApi);
  }


  deleteEquipos( id: string):Observable<void> {
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.delete<void>(url);
  }
}