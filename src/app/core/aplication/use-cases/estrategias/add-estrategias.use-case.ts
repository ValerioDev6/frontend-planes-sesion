import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { EstrategiasEntity } from '../../../domain/entities/ayudas/estrategias.entity';
import { EstrategiasRespositoryPort } from '../../../domain/ports/repositories/estrategias.respository.port';

@Injectable({
  providedIn: 'root'
})
export class AddEstrategiasUseCase {

  private _estrategiasrespository  = inject(EstrategiasRespositoryPort);

  execute( estrategias: EstrategiasEntity):Observable<EstrategiasEntity>{
    return this._estrategiasrespository.addEstrategias( estrategias );
  }
}
