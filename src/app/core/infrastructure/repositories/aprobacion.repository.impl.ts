import { inject, Injectable } from '@angular/core';
import { AprobacionRespositoryPort } from '../../domain/ports/repositories/aprobacion.repository.port';
import { Observable } from 'rxjs';
import { AprobacionEntity } from '../../domain/entities/aprobacion.entity';
import { AprobacionService } from '../services/aprobacion.service';

@Injectable({
  providedIn: 'root'
})
export class AprobacionRepositoryImpl implements AprobacionRespositoryPort {

  private _aprobacionService =inject(AprobacionService)

  getAprobaciones(): Observable<AprobacionEntity[]> {

    return this._aprobacionService.getAprobaciones();

  }
  addAprobacion(Aprobacion: AprobacionEntity): Observable<AprobacionEntity> {

    return this._aprobacionService.addAprobacion( Aprobacion );

  }
  updateAprobacion(Aprobacion: AprobacionEntity): Observable<void> {

    return this._aprobacionService.updateAprobacion( Aprobacion );

  }
  deleteAprobacion(id: string): Observable<void> {

    return this._aprobacionService.deleteAprobacion( id );

  }
  getAprobacionById(id: string): Observable<AprobacionEntity> {

    return this._aprobacionService.getAprobacionById( id );

  }
}