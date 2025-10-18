import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { EquiposRespositoryPort } from '../../../domain/ports/repositories/equipos.repository.port';
import { EquiposEntity } from '../../../domain/entities/recursos/equipos.entity';

@Injectable({
  providedIn: 'root',
})
export class UpdateEquipoUseCase {
  private readonly _EquipoRepository = inject(EquiposRespositoryPort);

  execute(Equipo: EquiposEntity): Observable<void> {
    return this._EquipoRepository.updateEquipos(  Equipo );
  }
}
