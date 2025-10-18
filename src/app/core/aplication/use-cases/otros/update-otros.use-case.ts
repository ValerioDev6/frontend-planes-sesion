import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { OtrosRespositoryPort } from '../../../domain/ports/repositories/otros.repository.port';
import { OtrosEntity } from '../../../domain/entities/recursos/otros.entity';

@Injectable({
  providedIn: 'root',
})
export class UpdateOtroUseCase {
  private readonly _OtroRepository = inject(OtrosRespositoryPort);

  execute(Otro: OtrosEntity): Observable<void> {
    return this._OtroRepository.updateOtros(  Otro );
  }
}
