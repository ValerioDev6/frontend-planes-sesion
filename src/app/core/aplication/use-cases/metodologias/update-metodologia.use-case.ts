import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { MetodologiaRespositoryPort } from '../../../domain/ports/repositories/metodologias.repository';
import { MetodologiasEntity } from '../../../domain/entities/ayudas/metodologias.entity';

@Injectable({
  providedIn: 'root'
})
export class UpdateMetodologiaUseCase {

  private _Metodologiarespository  = inject(MetodologiaRespositoryPort);

  execute( metodologia: MetodologiasEntity):Observable<void>{
    return this._Metodologiarespository.updateMetodologia( metodologia );
  }
}
