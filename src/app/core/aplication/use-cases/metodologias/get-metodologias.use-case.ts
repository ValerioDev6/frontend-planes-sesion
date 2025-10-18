import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { MetodologiaRespositoryPort } from '../../../domain/ports/repositories/metodologias.repository';
import { MetodologiasEntity } from '../../../domain/entities/ayudas/metodologias.entity';

@Injectable({
  providedIn: 'root'
})
export class GetMetodologiasUseCase {

  private _Metodologiarespository  = inject(MetodologiaRespositoryPort);

  execute():Observable<MetodologiasEntity[]>{
    return this._Metodologiarespository.getMetodologia();
  }
}
