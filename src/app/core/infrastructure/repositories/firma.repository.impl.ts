import { inject, Injectable } from '@angular/core';
import { FirmaRespositoryPort } from '../../domain/ports/repositories/firma.respository.port';
import { Observable } from 'rxjs';
import { FirmaEntity } from '../../domain/entities/firma.entity';
import { FirmaService } from '../services/firma.service';

@Injectable({
  providedIn: 'root'
})
export class FirmaRepositoryImpl implements FirmaRespositoryPort {

  private _firmaService = inject(FirmaService);

  getFirmas(): Observable<FirmaEntity[]> {

      return  this._firmaService.getFirmas();
  }
  addFirma(Firma: FirmaEntity): Observable<FirmaEntity> {

      return  this._firmaService.addFirma( Firma );
  }
  updateFirma(Firma: FirmaEntity): Observable<void> {

      return  this._firmaService.updateFirma( Firma );
  }
  deleteFirma(id: string): Observable<void> {

      return  this._firmaService.deleteFirma( id );
  }
  getFirmaById(id: string): Observable<FirmaEntity> {

      return  this._firmaService.getFirmaById( id );
  }
}