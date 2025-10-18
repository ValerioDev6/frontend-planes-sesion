import { Injectable, inject } from '@angular/core';
import { URL_AYUDAS } from '../../../shared/config/config';
import { Observable, delay, map } from 'rxjs';
import { HttpAdapter } from '../adapters/http/http.adapter';
import { AyudaEntity } from '../../domain/entities/ayuda.entity';
import { AyudasDto } from '../dto/ayuda.dto';
import { AyudaMapper } from '../../domain/mappers/ayuda.mapper';

@Injectable({
  providedIn: 'root'
})
export class AyudaService {

  private endpoint = `${URL_AYUDAS}`;
  private _httpAdapter = inject(HttpAdapter);

  getAyudas():Observable<AyudaEntity[]> {
    return this._httpAdapter.get<AyudasDto[]>(`${this.endpoint}`).pipe(
      delay(1000),
      map( (apiAyuda) => apiAyuda.map( AyudaMapper.fromDtoToDomain ))
    );
  }

  addAyuda( ayuda: AyudaEntity):Observable<AyudaEntity> {
    const apiPersonal = AyudaMapper.fromDomainToDto( ayuda);
    return this._httpAdapter.post<AyudasDto>(this.endpoint, apiPersonal).pipe(
      map(AyudaMapper.fromDtoToDomain)
    );
  }

  getAyudaById( id:string):Observable<AyudaEntity >{
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.get<AyudasDto>(url).pipe(
      map(AyudaMapper.fromDtoToDomain)
    )
  }

  updateAyuda( ayuda: AyudaEntity): Observable<void> {
    const url = `${this.endpoint}/${ayuda.id}`;
    const personalApi = AyudaMapper.fromDomainToDto(ayuda);
    return this._httpAdapter.put<void>(url, personalApi );
  }

  deleteAyuda( id: string):Observable<void> {
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.delete<void>(url);
  }
}