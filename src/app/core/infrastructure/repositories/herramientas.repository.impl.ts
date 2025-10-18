import { inject, Injectable } from '@angular/core';
import { HerramientaRespositoryPort } from '../../domain/ports/repositories/herramienta.repository.port';
import { Observable } from 'rxjs';
import { HerramientasEntity } from '../../domain/entities/recursos/herramientas.entity';
import { HerramientasService } from '../services/herramientas.service';

@Injectable({
  providedIn: 'root'
})
export class HerramientasRepositoryImpl  implements HerramientaRespositoryPort {

  private readonly _herramientaService = inject(HerramientasService);

  getHerramientas(): Observable<HerramientasEntity[]> {

      return this._herramientaService.getHerramientas();
  }
  addHerramientas(herramientas: HerramientasEntity): Observable<HerramientasEntity> {

      return this._herramientaService.addHerramientas( herramientas );
  }
  updateHerramientas(herramientas: HerramientasEntity): Observable<void> {

      return this._herramientaService.updateHerramientas(  herramientas );
  }
  deleteHerramientas(id: string): Observable<void> {

      return this._herramientaService.deleteHerramientas( id );
  }
  getHerramientasById(id: string): Observable<HerramientasEntity> {

      return this._herramientaService.getHerramientasById( id );
  }
}