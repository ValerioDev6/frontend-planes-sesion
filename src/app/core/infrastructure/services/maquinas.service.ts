import { inject, Injectable } from '@angular/core';
import { URL_MAQUINAS } from '../../../shared/config/config';
import { HttpAdapter } from '../adapters/http/http.adapter';
import { Observable } from 'rxjs/internal/Observable';
import { delay, map } from 'rxjs';
import { MaquinasEntity } from '../../domain/entities/recursos/maquinas.entity';
import { MaquinasDto } from '../dto/recursos/maquinas.dito';
import { MaquinasMapper } from '../../domain/mappers/recursos/maquinas.mapper';

@Injectable({
  providedIn: 'root'
})
export class MaquinasService {
  private endpoint = `${URL_MAQUINAS}`
  private _httpAdapter = inject(HttpAdapter);

  getMaquinas():Observable<MaquinasEntity[]>{
    return this._httpAdapter.get<MaquinasDto[]>(this.endpoint).pipe(
      delay(1000),
      map((apiUsers) => apiUsers.map( MaquinasMapper.fromDtoToDomain))
    )
  }


  addMaquinas( Maquinas: MaquinasEntity ):Observable<MaquinasEntity> {
    const apiUser  = MaquinasMapper.fromDomainToDto(Maquinas);
    return this._httpAdapter.post<MaquinasDto>(this.endpoint, apiUser).pipe(
      map(MaquinasMapper.fromDtoToDomain)
    )
  }

  getMaquinasById( id: string):Observable<MaquinasEntity>{
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.get<MaquinasDto>(url).pipe(
      map(MaquinasMapper.fromDtoToDomain)
    );
  }

  updateMaquinas(Maquinas: MaquinasEntity): Observable<void> {
    const url = `${this.endpoint}/${Maquinas.id}`;
    const userApi = MaquinasMapper.fromDomainToDto(Maquinas);
    return this._httpAdapter.put<void>(url, userApi);
  }


  deleteMaquinas( id: string):Observable<void> {
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.delete<void>(url);
  }

}