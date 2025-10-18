import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { HerramientaRespositoryPort } from '../../../domain/ports/repositories/herramienta.repository.port';
import { HerramientasEntity } from '../../../domain/entities/recursos/herramientas.entity';
import { MaquinasRespositoryPort } from '../../../domain/ports/repositories/maquinas.repository.port';
import { EquiposRespositoryPort } from '../../../domain/ports/repositories/equipos.repository.port';

@Injectable({
  providedIn: 'root',
})
export class DeleteEquipoUseCase {
  private readonly _EquipoRepository = inject(EquiposRespositoryPort);

  execute(EquipoId: string): Observable<void> {
    return this._EquipoRepository.deleteEquipos(  EquipoId );
  }
}
