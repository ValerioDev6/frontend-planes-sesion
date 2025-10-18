import { inject, Injectable } from '@angular/core';
import { ActividadesRespositoryPort } from '../../domain/ports/repositories/actividades.repository.port';
import { Observable } from 'rxjs';
import { ActividadesEntity } from '../../domain/entities/plan-sesion/actividades.entity';
import { ActividadesService } from '../services/actividades.service';

@Injectable({
  providedIn: 'root'
})
export class ActividadesRepositoryImpl implements ActividadesRespositoryPort {

  private _actividadesService = inject(ActividadesService);

  getActividades(): Observable<ActividadesEntity[]> {

      return this._actividadesService.getActividades();

  }
  addActividades(Actividades: ActividadesEntity): Observable<ActividadesEntity> {

      return this._actividadesService.addActividades( Actividades );

  }
  updateActividades(Actividades: ActividadesEntity): Observable<void> {

      return this._actividadesService.updateActividades( Actividades );

  }
  deleteActividades(id: string): Observable<void> {

      return this._actividadesService.deleteActividades( id );

  }
  getActividadesById(id: string): Observable<ActividadesEntity> {

      return this._actividadesService.getActividadesById( id );

  }
}