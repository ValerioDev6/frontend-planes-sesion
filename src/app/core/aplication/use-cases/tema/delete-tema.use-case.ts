import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { TemaRespositoryPort } from '../../../domain/ports/repositories/temas.repository.port';


@Injectable({
  providedIn: 'root',
})
export class DeleteTemasUseCase {

  private TemaRepository = inject(TemaRespositoryPort);

  execute(temasId: string): Observable<void> {
    return this.TemaRepository.deleteTemas(temasId);
  }
}
