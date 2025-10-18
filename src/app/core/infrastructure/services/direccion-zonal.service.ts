


import { Injectable, inject } from '@angular/core';
import { URL_DIRECCION_ZONAL } from '../../../shared/config/config';
import { HttpAdapter } from '../adapters/http/http.adapter';
import { DireccionZonalEntity } from '../../domain/entities/direccion-zonal.entity';
import { Observable, delay, map, tap } from 'rxjs';
import { DireccionZonalMapper } from '../../domain/mappers/direccion-zonal.mapper';
import { DireccionZonalDto } from '../dto/direccion-zonal.dto';

@Injectable({
  providedIn: 'root'
})
export class DireccionZonalService {

  private endpoint = `${URL_DIRECCION_ZONAL}`;
  private _httpAdapter = inject(HttpAdapter);

  getDirecionZonales():Observable<DireccionZonalEntity[]>{
    return this._httpAdapter.get<DireccionZonalEntity[]>(this.endpoint).pipe(
      delay(1000),
      map((apiDireccion) => apiDireccion.map( DireccionZonalMapper.fromDtoToDomain))
    )
  }


  addDireccionZonal( direccion: DireccionZonalEntity ):Observable<DireccionZonalEntity> {
    const apiDireccion  = DireccionZonalMapper.fromDomainToDto(direccion);
    return this._httpAdapter.post<DireccionZonalDto>(this.endpoint, apiDireccion).pipe(
      map(DireccionZonalMapper.fromDtoToDomain)
    )
  }

  getDirecionZonalById(id: string): Observable<DireccionZonalEntity> {
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.get<DireccionZonalDto>(url).pipe(
        map(DireccionZonalMapper.fromDtoToDomain)
    );
}



  updateDireccionZonal(direccion: DireccionZonalEntity): Observable<void> {
    const url = `${this.endpoint}/${direccion.id} `;
    const direccionApi = DireccionZonalMapper.fromDomainToDto(direccion);
    return this._httpAdapter.put<void>(url, direccionApi);
  }


  deleteDireccionZonal( id: string):Observable<void> {
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.delete<void>(url);
  }

}
