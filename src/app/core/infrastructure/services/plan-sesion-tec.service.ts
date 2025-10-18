import { inject, Injectable } from '@angular/core';
import { URL_PLAN_SESION_TEC } from '../../../shared/config/config';
import { PlanSesionTecEntity } from '../../domain/entities/plan-sesion-tec.entity';
import { PlanSesionTecDto } from '../dto/plan-sesion-tec.dto';
import { delay, map, Observable } from 'rxjs';
import { HttpAdapter } from '../adapters/http/http.adapter';
import { PlanSesionTecMapper } from '../../domain/mappers/plan-sesion-tec.mapper';

@Injectable({
  providedIn: 'root'
})
export class PlanSesionTecService {

  private endpoint = `${URL_PLAN_SESION_TEC}`

  private _httpAdapter = inject(HttpAdapter);

  getPlanSesionTecs():Observable<PlanSesionTecEntity[]>{
    return this._httpAdapter.get<PlanSesionTecDto[]>(this.endpoint).pipe(
      delay(1000),
      map((apiUsers) => apiUsers.map( PlanSesionTecMapper.fromDtoToDomain))
    )
  }

  addPlanSesionTec( user: PlanSesionTecEntity ):Observable<PlanSesionTecEntity> {
    const apiUser  = PlanSesionTecMapper.fromDomainToDto(user);
    return this._httpAdapter.post<PlanSesionTecDto>(this.endpoint, apiUser).pipe(
      map(PlanSesionTecMapper.fromDtoToDomain)
    )
  }


}