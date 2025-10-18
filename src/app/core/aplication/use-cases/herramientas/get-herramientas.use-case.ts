import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { HerramientaRespositoryPort } from '../../../domain/ports/repositories/herramienta.repository.port';
import { HerramientasEntity } from '../../../domain/entities/recursos/herramientas.entity';

@Injectable({
  providedIn: 'root',
})
export class GetHerramientasUseCase {
  private readonly _herramientaRepository = inject(HerramientaRespositoryPort);

  execute(): Observable<HerramientasEntity[]> {
    return this._herramientaRepository.getHerramientas( );
  }
}
