import { inject, Injectable } from '@angular/core';
import { InstrumentosRespositoryPort } from '../../domain/ports/repositories/instrumentos.repository.port';
import { Observable } from 'rxjs';
import { InstrumentosEntity } from '../../domain/entities/recursos/intrumentos.entity';
import { InstrumentosService } from '../services/instrumentos.service';

@Injectable({
  providedIn: 'root'
})
export class InstrumentosRepositoryImpl implements InstrumentosRespositoryPort {

  private readonly _instrumentosService = inject(InstrumentosService);


  getInstrumentos(): Observable<InstrumentosEntity[]> {

    return this._instrumentosService.getInstrumentos();
  }

  addInstrumentos(instrumentos: InstrumentosEntity): Observable<InstrumentosEntity> {

    return this._instrumentosService.addInstrumentos(instrumentos);
  }

  updateInstrumentos(instrumentos: InstrumentosEntity): Observable<void> {

    return this._instrumentosService.updateInstrumentos( instrumentos);
  }

  deleteInstrumentos(id: string): Observable<void> {

    return this._instrumentosService.deleteInstrumentos( id );
  }

  getInstrumentosById(id: string): Observable<InstrumentosEntity> {

    return this._instrumentosService.getInstrumentosById( id );
  }
}