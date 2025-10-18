import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { HerramientaRespositoryPort } from '../../../domain/ports/repositories/herramienta.repository.port';
import { HerramientasEntity } from '../../../domain/entities/recursos/herramientas.entity';
import { MaquinasEntity } from '../../../domain/entities/recursos/maquinas.entity';
import { MaquinasRespositoryPort } from '../../../domain/ports/repositories/maquinas.repository.port';

@Injectable({
  providedIn: 'root',
})
export class GetMaquinaByIdUseCase {
  private readonly _MaquinaRepository = inject(MaquinasRespositoryPort);

  execute(MaquinaId: string): Observable<MaquinasEntity> {
    return this._MaquinaRepository.getMaquinasById(  MaquinaId );
  }
}
