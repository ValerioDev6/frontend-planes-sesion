import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { InstrumentosRespositoryPort } from '../../../domain/ports/repositories/instrumentos.repository.port';
import { InstrumentosEntity } from '../../../domain/entities/recursos/intrumentos.entity';

@Injectable({
  providedIn: 'root',
})
export class GetInstrumentosByIdUseCase {
  private readonly _InstrumentosRepository = inject(InstrumentosRespositoryPort);

  execute(InstrumentosId: string): Observable<InstrumentosEntity> {
    return this._InstrumentosRepository.getInstrumentosById(  InstrumentosId );
  }
}
