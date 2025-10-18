import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { MaquinasRespositoryPort } from '../../../domain/ports/repositories/maquinas.repository.port';
import { MaquinasEntity } from '../../../domain/entities/recursos/maquinas.entity';

@Injectable({
  providedIn: 'root',
})
export class GetMaquinasUseCase {
  private readonly _MaquinaRepository = inject(MaquinasRespositoryPort);

  execute(): Observable<MaquinasEntity[]> {
    return this._MaquinaRepository.getMaquinas( );
  }
}
