import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { OtrosRespositoryPort } from '../../../domain/ports/repositories/otros.repository.port';
import { OtrosEntity } from '../../../domain/entities/recursos/otros.entity';

@Injectable({
  providedIn: 'root',
})
export class GetOtrosUseCase {
  private readonly _MaquinaRepository = inject(OtrosRespositoryPort);

  execute(): Observable<OtrosEntity[]> {
    return this._MaquinaRepository.getOtros();
  }
}
