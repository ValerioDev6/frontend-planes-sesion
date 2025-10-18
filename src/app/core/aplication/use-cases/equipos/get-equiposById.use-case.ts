import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { EquiposRespositoryPort } from '../../../domain/ports/repositories/equipos.repository.port';
import { EquiposEntity } from '../../../domain/entities/recursos/equipos.entity';

@Injectable({
  providedIn: 'root',
})
export class GetEquiposByIdUseCase {
  private readonly _EquiposRepository = inject(EquiposRespositoryPort);

  execute(EquiposId: string): Observable<EquiposEntity> {
    return this._EquiposRepository.getEquiposById(  EquiposId );
  }
}
