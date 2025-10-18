import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { EstrategiasRespositoryPort } from '../../../domain/ports/repositories/estrategias.respository.port';
import { EstrategiasEntity } from '../../../domain/entities/ayudas/estrategias.entity';

@Injectable({
  providedIn: 'root'
})
export class GetEstrategiasUseCase {

  private _estrategiasrespository  = inject(EstrategiasRespositoryPort);

  execute():Observable<EstrategiasEntity[]>{
    return this._estrategiasrespository.getEstrategias();
  }
}
