import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { InstrumentosEntity } from '../../../domain/entities/recursos/intrumentos.entity';
import { InstrumentosRespositoryPort } from '../../../domain/ports/repositories/instrumentos.repository.port';

@Injectable({
  providedIn: 'root',
})
export class AddInstrumentosUseCase {

  private readonly _InstrumentosRepository = inject(InstrumentosRespositoryPort);

  execute(Instrumentos: InstrumentosEntity): Observable<InstrumentosEntity> {
    return this._InstrumentosRepository.addInstrumentos(  Instrumentos );
  }
}
