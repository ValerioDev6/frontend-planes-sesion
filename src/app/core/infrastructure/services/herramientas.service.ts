import { inject, Injectable } from '@angular/core';
import { URL_HERRAMIENTAS } from '../../../shared/config/config';
import { HttpAdapter } from '../adapters/http/http.adapter';
import { delay, map, Observable } from 'rxjs';
import { HerramientasEntity } from '../../domain/entities/recursos/herramientas.entity';
import { HerramientasDto } from '../dto/recursos/herramientas.dto';
import { HerramientasMapper } from '../../domain/mappers/recursos/herramientas.mapper';

@Injectable({
  providedIn: 'root'
})
export class HerramientasService {
  private endpoint = `${URL_HERRAMIENTAS}`

  private _httpAdapter = inject(HttpAdapter);

  getHerramientas():Observable<HerramientasEntity[]>{
    return this._httpAdapter.get<HerramientasDto[]>(this.endpoint).pipe(
      delay(1000),
      map((apiUsers) => apiUsers.map( HerramientasMapper.fromDtoToDomain))
    )
  }


  addHerramientas( Herramientas: HerramientasEntity ):Observable<HerramientasEntity> {
    const apiUser  = HerramientasMapper.fromDomainToDto(Herramientas);
    return this._httpAdapter.post<HerramientasDto>(this.endpoint, apiUser).pipe(
      map(HerramientasMapper.fromDtoToDomain)
    )
  }

  getHerramientasById( id: string):Observable<HerramientasEntity>{
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.get<HerramientasDto>(url).pipe(
      map(HerramientasMapper.fromDtoToDomain)
    );
  }

  updateHerramientas(Herramientas: HerramientasEntity): Observable<void> {
    const url = `${this.endpoint}/${Herramientas.id}`;
    const userApi = HerramientasMapper.fromDomainToDto(Herramientas);
    return this._httpAdapter.put<void>(url, userApi);
  }


  deleteHerramientas( id: string):Observable<void> {
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.delete<void>(url);
  }

}