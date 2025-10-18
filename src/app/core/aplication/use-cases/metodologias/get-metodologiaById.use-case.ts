import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { MetodologiaRespositoryPort } from '../../../domain/ports/repositories/metodologias.repository';
import { MetodologiasEntity } from '../../../domain/entities/ayudas/metodologias.entity';

@Injectable({
  providedIn: 'root'
})
export class GetMetodologiaByIdUseCase {

  private _Metodologiarespository  = inject(MetodologiaRespositoryPort);

  execute( id: string ):Observable<MetodologiasEntity>{
    return this._Metodologiarespository.getMetodologiaById( id );
  }
}
