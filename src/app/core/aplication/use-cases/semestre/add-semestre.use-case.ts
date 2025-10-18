import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { SemestreRespositoryPort } from '../../../domain/ports/repositories/semestre.repository.port';
import { SemestreEntity } from '../../../domain/entities/semestre.entity';

@Injectable({
  providedIn: 'root',
})
export class AdSemestreUseCase {
  private _semestreRepository = inject(SemestreRespositoryPort);

  execute(semestre:SemestreEntity): Observable<SemestreEntity> {
    return this._semestreRepository.addSemestre( semestre );
  }
}
