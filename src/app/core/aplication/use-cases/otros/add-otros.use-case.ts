import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { OtrosRespositoryPort } from '../../../domain/ports/repositories/otros.repository.port';
import { OtrosEntity } from '../../../domain/entities/recursos/otros.entity';

@Injectable({
  providedIn: 'root',
})
export class AddOtrosUseCase {

  private readonly _OtrosRepository = inject(OtrosRespositoryPort);

  execute(Otros: OtrosEntity): Observable<OtrosEntity> {
    return this._OtrosRepository.addOtros(  Otros );
  }
}
