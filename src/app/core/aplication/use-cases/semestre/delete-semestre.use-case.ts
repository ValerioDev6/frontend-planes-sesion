import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { SemestreRespositoryPort } from '../../../domain/ports/repositories/semestre.repository.port';
import { SemestreEntity } from '../../../domain/entities/semestre.entity';

@Injectable({
  providedIn: 'root',
})
export class DeleteSemestreUseCase {
  private _semestreRepository = inject(SemestreRespositoryPort);

  execute(semestreId:string): Observable<void> {
    return this._semestreRepository.deleteSemestre( semestreId );
  }
}
