import { Injectable, inject } from '@angular/core';
import { Observable, delay, map } from 'rxjs';
import { HttpAdapter } from '../adapters/http/http.adapter';
import { URL_MEDIOS } from '../../../shared/config/config';
import { MediosEntity } from '../../domain/entities/ayudas/medios.entity';
import { MediosMapper } from '../../domain/mappers/ayudas/medios.mapper';
import { MediosDto } from '../dto/ayudas/medios.dto';

@Injectable({
  providedIn: 'root'
})
export class MediosService {


  private endpoint = `${URL_MEDIOS}`;
  private _httpAdapter = inject(HttpAdapter);

  getMedios():Observable<MediosEntity[]>{
    return this._httpAdapter.get<MediosEntity[]>(this.endpoint).pipe(
      delay(1000),
      map((apiMedios) => apiMedios.map( MediosMapper.fromDtoToDomain))
    )
  }


  addMedios( medios: MediosEntity ):Observable<MediosEntity> {
    const apiDireccion  = MediosMapper.fromDomainToDto(medios);
    return this._httpAdapter.post<MediosDto>(this.endpoint, apiDireccion).pipe(
      map(MediosMapper.fromDtoToDomain)
    )
  }

  getMediosById(id: string): Observable<MediosEntity> {
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.get<MediosDto>(url).pipe(
        map(MediosMapper.fromDtoToDomain)
    );
}



  updateMedios(medios: MediosEntity): Observable<void> {
    const url = `${this.endpoint}/${medios.id} `;
    const direccionApi = MediosMapper.fromDomainToDto(medios);
    return this._httpAdapter.put<void>(url, direccionApi);
  }


  deleteMedios( id: string):Observable<void> {
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.delete<void>(url);
  }

}
