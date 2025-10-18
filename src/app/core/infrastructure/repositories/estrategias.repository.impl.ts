import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { EstrategiasService } from '../services/estrategias.service';
import { EstrategiasRespositoryPort } from '../../domain/ports/repositories/estrategias.respository.port';
import { EstrategiasEntity } from '../../domain/entities/ayudas/estrategias.entity';

@Injectable({
  providedIn: 'root'
})
export class EstrategiasRespositoryImpl implements  EstrategiasRespositoryPort{
  private _estrategiaService = inject(EstrategiasService)
  getEstrategias(): Observable<EstrategiasEntity[]> {
    return this._estrategiaService.getEstrategias();
  }

  addEstrategias(estrategias: EstrategiasEntity): Observable<EstrategiasEntity> {
    return this._estrategiaService.addEstrategia( estrategias);

  }

  updateEstrategias(estrategias: EstrategiasEntity): Observable<void> {
    return this._estrategiaService.updateEstrategia( estrategias );

  }

  deleteEstrategias(id: string): Observable<void> {
    return this._estrategiaService.deleteEstrategia( id );

  }

  getEstrategiasById(id: string): Observable<EstrategiasEntity> {
    return this._estrategiaService.getEstrategiaById( id );

  }




}