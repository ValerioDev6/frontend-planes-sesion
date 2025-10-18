import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { MaquinasRespositoryPort } from '../../../domain/ports/repositories/maquinas.repository.port';
import { MaquinasEntity } from '../../../domain/entities/recursos/maquinas.entity';
import { EquiposRespositoryPort } from '../../../domain/ports/repositories/equipos.repository.port';
import { EquiposEntity } from '../../../domain/entities/recursos/equipos.entity';

@Injectable({
  providedIn: 'root',
})
export class GetEquiposUseCase {
  private readonly _MaquinaRepository = inject(EquiposRespositoryPort);

  execute(): Observable<EquiposEntity[]> {
    return this._MaquinaRepository.getEquipos();
  }
}
