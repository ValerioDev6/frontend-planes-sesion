import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { OtrosRespositoryPort } from '../../../domain/ports/repositories/otros.repository.port';

@Injectable({
  providedIn: 'root',
})
export class DeleteOtrosUseCase {
  private readonly _OtrosRepository = inject(OtrosRespositoryPort);

  execute(OtrosId: string): Observable<void> {
    return this._OtrosRepository.deleteOtros(  OtrosId );
  }
}
