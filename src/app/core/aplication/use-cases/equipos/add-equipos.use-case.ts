import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { EquiposRespositoryPort } from '../../../domain/ports/repositories/equipos.repository.port';
import { EquiposEntity } from '../../../domain/entities/recursos/equipos.entity';

@Injectable({
  providedIn: 'root',
})
export class AddEquipoUseCase {

  private readonly _EquipoRepository = inject(EquiposRespositoryPort);

  execute(Equipo: EquiposEntity): Observable<EquiposEntity> {
    return this._EquipoRepository.addEquipos(  Equipo );
  }
}
