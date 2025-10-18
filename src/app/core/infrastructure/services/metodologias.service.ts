import { Injectable, inject } from '@angular/core';
import { Observable, delay, map } from 'rxjs';
import { HttpAdapter } from '../adapters/http/http.adapter';
import { URL_METODOLOGIAS } from '../../../shared/config/config';
import { MetodologiasEntity } from '../../domain/entities/ayudas/metodologias.entity';
import { MetodologiasMapper } from '../../domain/mappers/ayudas/metodologia.mapper';
import { MetodologiaDto } from '../dto/ayudas/metodologia.dto';


@Injectable({
  providedIn: 'root'
})
export class MetodologiaService {


  private endpoint = `${URL_METODOLOGIAS}`;
  private _httpAdapter = inject(HttpAdapter);

  getMetodologia():Observable<MetodologiasEntity[]>{
    return this._httpAdapter.get<MetodologiasEntity[]>(this.endpoint).pipe(
      delay(1000),
      map((apiMetodologia) => apiMetodologia.map( MetodologiasMapper.fromDtoToDomain))
    )
  }


  addMetodologia( metodologia: MetodologiasEntity ):Observable<MetodologiasEntity> {
    const apiDireccion  = MetodologiasMapper.fromDomainToDto(metodologia);
    return this._httpAdapter.post<MetodologiaDto>(this.endpoint, apiDireccion).pipe(
      map(MetodologiasMapper.fromDtoToDomain)
    )
  }

  getMetodologiaById(id: string): Observable<MetodologiasEntity> {
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.get<MetodologiaDto>(url).pipe(
        map(MetodologiasMapper.fromDtoToDomain)
    );
}



  updateMetodologia(metodologia: MetodologiasEntity): Observable<void> {
    const url = `${this.endpoint}/${metodologia.id} `;
    const direccionApi = MetodologiasMapper.fromDomainToDto(metodologia);
    return this._httpAdapter.put<void>(url, direccionApi);
  }


  deleteMetodologia( id: string):Observable<void> {
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.delete<void>(url);
  }

}
