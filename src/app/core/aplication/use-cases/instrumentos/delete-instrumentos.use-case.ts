import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { InstrumentosRespositoryPort } from '../../../domain/ports/repositories/instrumentos.repository.port';

@Injectable({
  providedIn: 'root',
})
export class DeleteInstrumentoUseCase {
  private readonly _InstrumentoRepository = inject(InstrumentosRespositoryPort);

  execute(InstrumentoId: string): Observable<void> {
    return this._InstrumentoRepository.deleteInstrumentos(  InstrumentoId );
  }
}
