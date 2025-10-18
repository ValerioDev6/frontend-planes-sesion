import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { HerramientaRespositoryPort } from '../../../domain/ports/repositories/herramienta.repository.port';
import { HerramientasEntity } from '../../../domain/entities/recursos/herramientas.entity';
import { MaquinasRespositoryPort } from '../../../domain/ports/repositories/maquinas.repository.port';

@Injectable({
  providedIn: 'root',
})
export class DeleteMaquinaUseCase {
  private readonly _MaquinaRepository = inject(MaquinasRespositoryPort);

  execute(MaquinaId: string): Observable<void> {
    return this._MaquinaRepository.deleteMaquinas(  MaquinaId );
  }
}
