import { inject, Injectable } from '@angular/core';
import { URL_INSTRUMENTOS } from '../../../shared/config/config';
import { HttpAdapter } from '../adapters/http/http.adapter';
import { delay, map, Observable } from 'rxjs';
import { InstrumentosEntity } from '../../domain/entities/recursos/intrumentos.entity';
import { InstrumentosDto } from '../dto/recursos/instrumentos.dto';
import { InstrumentosMapper } from '../../domain/mappers/recursos/instrumentos.mapper';

@Injectable({
  providedIn: 'root'
})
export class InstrumentosService {
  private endpoint = `${URL_INSTRUMENTOS}`
  private _httpAdapter = inject(HttpAdapter);

  getInstrumentos():Observable<InstrumentosEntity[]>{
    return this._httpAdapter.get<InstrumentosDto[]>(this.endpoint).pipe(
      delay(1000),
      map((apiUsers) => apiUsers.map( InstrumentosMapper.fromDtoToDomain))
    )
  }


  addInstrumentos( Instrumentos: InstrumentosEntity ):Observable<InstrumentosEntity> {
    const apiUser  = InstrumentosMapper.fromDomainToDto(Instrumentos);
    return this._httpAdapter.post<InstrumentosDto>(this.endpoint, apiUser).pipe(
      map(InstrumentosMapper.fromDtoToDomain)
    )
  }

  getInstrumentosById( id: string):Observable<InstrumentosEntity>{
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.get<InstrumentosDto>(url).pipe(
      map(InstrumentosMapper.fromDtoToDomain)
    );
  }

  updateInstrumentos(Instrumentos: InstrumentosEntity): Observable<void> {
    const url = `${this.endpoint}/${Instrumentos.id}`;
    const userApi = InstrumentosMapper.fromDomainToDto(Instrumentos);
    return this._httpAdapter.put<void>(url, userApi);
  }


  deleteInstrumentos( id: string):Observable<void> {
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.delete<void>(url);
  }


}