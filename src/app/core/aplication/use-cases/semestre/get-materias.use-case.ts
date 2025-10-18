import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { SemestreRespositoryPort } from '../../../domain/ports/repositories/semestre.repository.port';
import { SemestreEntity } from '../../../domain/entities/semestre.entity';

@Injectable({
  providedIn: 'root',
})
export class GetSemestresUseCase {
  private _semestreRepository = inject(SemestreRespositoryPort);

  execute(): Observable<SemestreEntity[]> {
    return this._semestreRepository.getSemestre();
  }
}
