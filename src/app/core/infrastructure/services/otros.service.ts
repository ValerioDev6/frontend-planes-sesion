import { inject, Injectable } from '@angular/core';
import { URL_OTROS } from '../../../shared/config/config';
import { HttpAdapter } from '../adapters/http/http.adapter';
import { delay, map, Observable } from 'rxjs';
import { OtrosEntity } from '../../domain/entities/recursos/otros.entity';
import { OtrosDto } from '../dto/recursos/otros.dto';
import { OtrosMapper } from '../../domain/mappers/recursos/otros.mapper';

@Injectable({
  providedIn: 'root'
})
export class OtrosService {

  private endpoint = `${URL_OTROS}`
  private _httpAdapter = inject(HttpAdapter);

  getOtros():Observable<OtrosEntity[]>{
    return this._httpAdapter.get<OtrosDto[]>(this.endpoint).pipe(
      delay(1000),
      map((apiUsers) => apiUsers.map( OtrosMapper.fromDtoToDomain))
    )
  }

  addOtros( Otros: OtrosEntity ):Observable<OtrosEntity> {
    const apiUser  = OtrosMapper.fromDomainToDto(Otros);
    return this._httpAdapter.post<OtrosDto>(this.endpoint, apiUser).pipe(
      map(OtrosMapper.fromDtoToDomain)
    )
  }

  getOtrosById( id: string):Observable<OtrosEntity>{
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.get<OtrosDto>(url).pipe(
      map(OtrosMapper.fromDtoToDomain)
    );
  }

  updateOtros(Otros: OtrosEntity): Observable<void> {
    const url = `${this.endpoint}/${Otros.id}`;
    const userApi = OtrosMapper.fromDomainToDto(Otros);
    return this._httpAdapter.put<void>(url, userApi);
  }


  deleteOtros( id: string):Observable<void> {
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.delete<void>(url);
  }

}