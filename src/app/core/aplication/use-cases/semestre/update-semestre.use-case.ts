import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { SemestreRespositoryPort } from '../../../domain/ports/repositories/semestre.repository.port';
import { SemestreEntity } from '../../../domain/entities/semestre.entity';

@Injectable({
  providedIn: 'root',
})
export class UpdateSemestreUseCase {
  private _semestreRepository = inject(SemestreRespositoryPort);

  execute(semestre:SemestreEntity): Observable<void> {
    return this._semestreRepository.updateSemestre( semestre );
  }
}
