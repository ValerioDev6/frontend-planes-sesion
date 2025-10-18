import { Injectable, inject } from '@angular/core';
import { AyudaRespositoryPort } from '../../domain/ports/repositories/ayuda.respository.port';
import { Observable } from 'rxjs';
import { AyudaEntity } from '../../domain/entities/ayuda.entity';
import { AyudaService } from '../services/ayuda.service';

@Injectable({
  providedIn: 'root'
})
export class AyudaRespositoryImpl implements AyudaRespositoryPort {

  private _ayudaService = inject(AyudaService)

  getAyudas(): Observable<AyudaEntity[]> {
    return this._ayudaService.getAyudas();
  }
  addAyuda(ayuda: AyudaEntity): Observable<AyudaEntity> {
    return this._ayudaService.addAyuda( ayuda );
  }
  updateAyuda(ayuda: AyudaEntity): Observable<void> {
    return this._ayudaService.updateAyuda( ayuda );
  }
  deleteAyuda(id: string): Observable<void> {
    return this._ayudaService.deleteAyuda( id );
  }
  getAyudaById(id: string): Observable<AyudaEntity> {
    return this._ayudaService.getAyudaById( id );
  }
}