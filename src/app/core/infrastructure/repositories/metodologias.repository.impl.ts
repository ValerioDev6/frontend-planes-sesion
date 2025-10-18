import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { MetodologiaRespositoryPort } from '../../domain/ports/repositories/metodologias.repository';
import { MetodologiasEntity } from '../../domain/entities/ayudas/metodologias.entity';
import { MetodologiaService } from '../services/metodologias.service';

@Injectable({
  providedIn: 'root'
})
export class MetodologiasRespositoryImpl implements  MetodologiaRespositoryPort{

  private _metodologiaService = inject( MetodologiaService );

  getMetodologia(): Observable<MetodologiasEntity[]> {

    return this._metodologiaService.getMetodologia();
  }
  addMetodologia(metodologia: MetodologiasEntity): Observable<MetodologiasEntity> {

    return this._metodologiaService.addMetodologia( metodologia );
  }
  updateMetodologia(mtodologia: MetodologiasEntity): Observable<void> {

    return this._metodologiaService.updateMetodologia( mtodologia );
  }
  deleteMetodologia(id: string): Observable<void> {

    return this._metodologiaService.deleteMetodologia( id );
  }
  getMetodologiaById(id: string): Observable<MetodologiasEntity> {

    return this._metodologiaService.getMetodologiaById( id );
  }


}