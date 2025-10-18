import { inject, Injectable } from '@angular/core';
import { OtrosRespositoryPort } from '../../domain/ports/repositories/otros.repository.port';
import { Observable } from 'rxjs';
import { OtrosEntity } from '../../domain/entities/recursos/otros.entity';
import { OtrosService } from '../services/otros.service';

@Injectable({
  providedIn: 'root'
})
export class OtrosRepositoryImpl implements OtrosRespositoryPort {

  private readonly _otrosService = inject(OtrosService);

  getOtros(): Observable<OtrosEntity[]> {

      return this._otrosService.getOtros();
  }
  addOtros(otros: OtrosEntity): Observable<OtrosEntity> {

      return this._otrosService.addOtros( otros);
  }
  updateOtros(otros: OtrosEntity): Observable<void> {

      return this._otrosService.updateOtros( otros);
  }
  deleteOtros(id: string): Observable<void> {

      return this._otrosService.deleteOtros( id);
  }
  getOtrosById(id: string): Observable<OtrosEntity> {

      return this._otrosService.getOtrosById( id );
  }



}