import { Injectable, inject } from '@angular/core';
import { URL_PERFIL } from '../../../shared/config/config';
import { HttpAdapter } from '../adapters/http/http.adapter';
import { Observable, delay, map } from 'rxjs';
import { PerfilEntity } from '../../domain/entities/perfil.entity';
import { PerfilDto } from '../dto/perfil.dto';
import { PerfilMapper } from '../../domain/mappers/perfil.mapper';

@Injectable({
  providedIn: 'root'
})
export class PerfilService {


  private endpoint = `${URL_PERFIL}`

  private _httpAdapter = inject(HttpAdapter);

  getPerfiles():Observable<PerfilEntity[]>{
    return this._httpAdapter.get<PerfilDto[]>(this.endpoint).pipe(
      delay(1000),
      map((apiUsers) => apiUsers.map( PerfilMapper.fromDtoToDomain))
    )
  }


  addPerfil( perfil: PerfilEntity ):Observable<PerfilEntity> {
    const apiUser  = PerfilMapper.fromDomainToDto(perfil);
    return this._httpAdapter.post<PerfilDto>(this.endpoint, apiUser).pipe(
      map(PerfilMapper.fromDtoToDomain)
    )
  }

  getPerfilById( id: string):Observable<PerfilEntity>{
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.get<PerfilDto>(url).pipe(
      map(PerfilMapper.fromDtoToDomain)
    );
  }

  updatePerfil(perfil: PerfilEntity): Observable<void> {
    const url = `${this.endpoint}/${perfil.id}`;
    const userApi = PerfilMapper.fromDomainToDto(perfil);
    return this._httpAdapter.put<void>(url, userApi);
  }


  deletePerfil( id: string):Observable<void> {
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.delete<void>(url);
  }
}