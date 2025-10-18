import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { InstrumentosRespositoryPort } from '../../../domain/ports/repositories/instrumentos.repository.port';
import { InstrumentosEntity } from '../../../domain/entities/recursos/intrumentos.entity';

@Injectable({
  providedIn: 'root',
})
export class UpdateInstrumentoUseCase {
  private readonly _InstrumentoRepository = inject(InstrumentosRespositoryPort);

  execute(Instrumento: InstrumentosEntity): Observable<void> {
    return this._InstrumentoRepository.updateInstrumentos(  Instrumento );
  }
}
