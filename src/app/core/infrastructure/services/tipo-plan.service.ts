import { inject, Injectable } from '@angular/core';
import { URL_TIPOS_PLAN } from '../../../shared/config/config';
import { HttpAdapter } from '../adapters/http/http.adapter';
import { delay, map, Observable } from 'rxjs';
import { TipoPlanEntity } from '../../domain/entities/plan-sesion/tipo-plan.entity';
import { TiposPlanDto } from '../dto/tipos-plan.dto';
import { TipoPlanMapper } from '../../domain/mappers/plan-sesion/tipo-plan.mapper';

@Injectable({
  providedIn: 'root'
})
export class TipoPlanService {

  private endpoint = `${URL_TIPOS_PLAN}`
  private _httpAdapter = inject(HttpAdapter);

  getTiposPLanes():Observable<TipoPlanEntity[]>{
    return this._httpAdapter.get<TiposPlanDto[]>(this.endpoint).pipe(
      delay(1000),
      map((apiUsers) => apiUsers.map( TipoPlanMapper.fromDtoToDomain))
    )
  }


  addTiposPLan( TiposPLan: TipoPlanEntity ):Observable<TipoPlanEntity> {
    const apiUser  = TipoPlanMapper.fromDomainToDto(TiposPLan);
    return this._httpAdapter.post<TiposPlanDto>(this.endpoint, apiUser).pipe(
      map(TipoPlanMapper.fromDtoToDomain)
    )
  }

  getTiposPLanById( id: string):Observable<TipoPlanEntity>{
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.get<TiposPlanDto>(url).pipe(
      map(TipoPlanMapper.fromDtoToDomain)
    );
  }

  updateTiposPLan(TiposPLan: TipoPlanEntity): Observable<void> {
    const url = `${this.endpoint}/${TiposPLan.id}`;
    const userApi = TipoPlanMapper.fromDomainToDto(TiposPLan);
    return this._httpAdapter.put<void>(url, userApi);
  }


  deleteTiposPLan( id: string):Observable<void> {
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.delete<void>(url);
  }
}