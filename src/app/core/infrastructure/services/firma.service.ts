import { inject, Injectable } from '@angular/core';
import { URL_FIRMAS } from '../../../shared/config/config';
import { HttpAdapter } from '../adapters/http/http.adapter';
import { delay, map, Observable } from 'rxjs';
import { FirmaEntity } from '../../domain/entities/firma.entity';
import { FirmasDto } from '../dto/firma.dto';
import { FirmaMapper } from '../../domain/mappers/firma.mapper';

@Injectable({
  providedIn: 'root'
})
export class FirmaService {

  private endpoint = `${URL_FIRMAS}`

  private _httpAdapter = inject(HttpAdapter);

  getFirmas():Observable<FirmaEntity[]>{
    return this._httpAdapter.get<FirmasDto[]>(this.endpoint).pipe(
      delay(1000),
      map((apiUsers) => apiUsers.map( FirmaMapper.fromDtoToDomain))
    )
  }


  addFirma( Firma: FirmaEntity ):Observable<FirmaEntity> {
    const apiUser  = FirmaMapper.fromDomainToDto(Firma);
    return this._httpAdapter.post<FirmasDto>(this.endpoint, apiUser).pipe(
      map(FirmaMapper.fromDtoToDomain)
    )
  }

  getFirmaById( id: string):Observable<FirmaEntity>{
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.get<FirmasDto>(url).pipe(
      map(FirmaMapper.fromDtoToDomain)
    );
  }

  updateFirma(Firma: FirmaEntity): Observable<void> {
    const url = `${this.endpoint}/${Firma.id}`;
    const userApi = FirmaMapper.fromDomainToDto(Firma);
    return this._httpAdapter.put<void>(url, userApi);
  }


  deleteFirma( id: string):Observable<void> {
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.delete<void>(url);
  }
}