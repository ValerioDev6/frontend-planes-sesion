import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { EstrategiasEntity } from '../../../domain/entities/ayudas/estrategias.entity';
import { EstrategiasRespositoryPort } from '../../../domain/ports/repositories/estrategias.respository.port';

@Injectable({
  providedIn: 'root'
})
export class UpdateEstrategiasUseCase {

  private _estrategiasrespository  = inject(EstrategiasRespositoryPort);

  execute( estrategias: EstrategiasEntity):Observable<void>{
    return this._estrategiasrespository.updateEstrategias( estrategias );
  }
}
