import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { MetodologiaRespositoryPort } from '../../../domain/ports/repositories/metodologias.repository';
import { MetodologiasEntity } from '../../../domain/entities/ayudas/metodologias.entity';

@Injectable({
  providedIn: 'root'
})
export class AddMetodologiaUseCase {

  private _metododologiaRepository  = inject(MetodologiaRespositoryPort);

  execute( metodologia: MetodologiasEntity):Observable<MetodologiasEntity>{
    return this._metododologiaRepository.addMetodologia( metodologia );
  }
}
