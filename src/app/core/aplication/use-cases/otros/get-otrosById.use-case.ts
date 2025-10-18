import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { OtrosRespositoryPort } from '../../../domain/ports/repositories/otros.repository.port';
import { OtrosEntity } from '../../../domain/entities/recursos/otros.entity';

@Injectable({
  providedIn: 'root',
})
export class GetOtroByIdUseCase {
  private readonly _OtroRepository = inject(OtrosRespositoryPort);

  execute(OtroId: string): Observable<OtrosEntity> {
    return this._OtroRepository.getOtrosById(  OtroId );
  }
}
