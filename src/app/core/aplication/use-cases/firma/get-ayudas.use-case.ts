import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { FirmaRespositoryPort } from '../../../domain/ports/repositories/firma.respository.port';
import { FirmaEntity } from '../../../domain/entities/firma.entity';

@Injectable({
  providedIn: 'root'
})
export class GetFirmasUseCase {

  private _Firmarespository  = inject(FirmaRespositoryPort);

  execute():Observable<FirmaEntity[]> {
    return this._Firmarespository.getFirmas()
  }
}
