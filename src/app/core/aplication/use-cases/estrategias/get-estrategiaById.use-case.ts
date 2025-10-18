import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { EstrategiasRespositoryPort } from '../../../domain/ports/repositories/estrategias.respository.port';
import { EstrategiasEntity } from '../../../domain/entities/ayudas/estrategias.entity';

@Injectable({
  providedIn: 'root'
})
export class GeyByIdEstrategiasUseCase {

  private _estrategiasrespository  = inject(EstrategiasRespositoryPort);

  execute( id: string):Observable<EstrategiasEntity>{
    return this._estrategiasrespository.getEstrategiasById( id );
  }
}
