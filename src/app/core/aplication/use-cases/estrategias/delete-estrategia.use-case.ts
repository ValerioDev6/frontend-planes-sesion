import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { EstrategiasRespositoryPort } from '../../../domain/ports/repositories/estrategias.respository.port';

@Injectable({
  providedIn: 'root'
})
export class DeleteEstrategiasUseCase {

  private _estrategiasrespository  = inject(EstrategiasRespositoryPort);

  execute( estrategiaId: string):Observable<void>{
    return this._estrategiasrespository.deleteEstrategias( estrategiaId );
  }
}
