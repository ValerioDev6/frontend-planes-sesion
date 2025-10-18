import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { HerramientaRespositoryPort } from '../../../domain/ports/repositories/herramienta.repository.port';
import { HerramientasEntity } from '../../../domain/entities/recursos/herramientas.entity';

@Injectable({
  providedIn: 'root',
})
export class GetHerramientaByIdUseCase {
  private readonly _herramientaRepository = inject(HerramientaRespositoryPort);

  execute(herramientaId: string): Observable<HerramientasEntity> {
    return this._herramientaRepository.getHerramientasById(  herramientaId );
  }
}
