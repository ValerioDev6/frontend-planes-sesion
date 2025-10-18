import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { HerramientaRespositoryPort } from '../../../domain/ports/repositories/herramienta.repository.port';
import { HerramientasEntity } from '../../../domain/entities/recursos/herramientas.entity';

@Injectable({
  providedIn: 'root',
})
export class UpdateHerramientaUseCase {
  private readonly _herramientaRepository = inject(HerramientaRespositoryPort);

  execute(herramienta: HerramientasEntity): Observable<void> {
    return this._herramientaRepository.updateHerramientas(  herramienta );
  }
}
