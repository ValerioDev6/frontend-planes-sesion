import { inject, Injectable } from '@angular/core';
import { URL_PLAN_SESION } from '../../../shared/config/config';
import { HttpAdapter } from '../adapters/http/http.adapter';
import { delay, map, Observable } from 'rxjs';
import { PlanSesionEntity } from '../../domain/entities/plan-sesion.entity';
import { PlanSesionDto } from '../dto/plan-sesion.dto';
import { PlanSesionMapper } from '../../domain/mappers/plan-sesion.mapper';

@Injectable({
  providedIn: 'root'
})
export class PlanSesionService {

  private endpoint = `${URL_PLAN_SESION}`

  private _httpAdapter = inject(HttpAdapter);

  getPlanSesiones():Observable<PlanSesionEntity[]>{
    return this._httpAdapter.get<PlanSesionDto[]>(this.endpoint).pipe(
      delay(1000),
      map((apiUsers) => apiUsers.map( PlanSesionMapper.fromDtoToDomain))
    )
  }


  addPlanSesiones( user: PlanSesionEntity ):Observable<PlanSesionEntity> {
    const apiUser  = PlanSesionMapper.fromDomainToDto(user);
    return this._httpAdapter.post<PlanSesionDto>(this.endpoint, apiUser).pipe(
      map(PlanSesionMapper.fromDtoToDomain)
    )
  }

  getPlanSesionById( id: string):Observable<PlanSesionEntity>{
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.get<PlanSesionDto>(url).pipe(
      map(PlanSesionMapper.fromDtoToDomain)
    );
  }

  deletePlanSesion( id: string):Observable<void> {
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.delete<void>(url);
  }
}