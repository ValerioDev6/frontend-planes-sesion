import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { InstrumentosRespositoryPort } from '../../../domain/ports/repositories/instrumentos.repository.port';
import { InstrumentosEntity } from '../../../domain/entities/recursos/intrumentos.entity';

@Injectable({
  providedIn: 'root',
})
export class GetInstrumentosUseCase {
  private readonly _MaquinaRepository = inject(InstrumentosRespositoryPort);

  execute(): Observable<InstrumentosEntity[]> {
    return this._MaquinaRepository.getInstrumentos();
  }
}
