import { Injectable, inject } from '@angular/core';
import { Observable, delay, map } from 'rxjs';
import { HttpAdapter } from '../adapters/http/http.adapter';
import { URL_ESTRATEGIAS } from '../../../shared/config/config';
import { EstrategiasEntity } from '../../domain/entities/ayudas/estrategias.entity';
import { EstrategiaDto } from '../dto/ayudas/estrategias.dto';
import { EstrategiasMapper } from '../../domain/mappers/ayudas/estrategias.mapper';

@Injectable({
  providedIn: 'root'
})
export class EstrategiasService {


  private endpoint = `${URL_ESTRATEGIAS}`;
  private _httpAdapter = inject(HttpAdapter);

  getEstrategias():Observable<EstrategiasEntity[]>{
    return this._httpAdapter.get<EstrategiasEntity[]>(this.endpoint).pipe(
      delay(1000),
      map((apiEstrategias) => apiEstrategias.map( EstrategiasMapper.fromDtoToDomain))
    )
  }


  addEstrategia( estrategia: EstrategiasEntity ):Observable<EstrategiasEntity> {
    const apiDireccion  = EstrategiasMapper.fromDomainToDto(estrategia);
    return this._httpAdapter.post<EstrategiaDto>(this.endpoint, apiDireccion).pipe(
      map(EstrategiasMapper.fromDtoToDomain)
    )
  }

  getEstrategiaById(id: string): Observable<EstrategiasEntity> {
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.get<EstrategiaDto>(url).pipe(
        map(EstrategiasMapper.fromDtoToDomain)
    );
}



  updateEstrategia(estrategia: EstrategiasEntity): Observable<void> {
    const url = `${this.endpoint}/${estrategia.id} `;
    const direccionApi = EstrategiasMapper.fromDomainToDto(estrategia);
    return this._httpAdapter.put<void>(url, direccionApi);
  }


  deleteEstrategia( id: string):Observable<void> {
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.delete<void>(url);
  }

}
