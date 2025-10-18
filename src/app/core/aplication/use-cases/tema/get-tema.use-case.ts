import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { TemaRespositoryPort } from '../../../domain/ports/repositories/temas.repository.port';
import { TemasEntity } from '../../../domain/entities/temas.entity';

@Injectable({
  providedIn: 'root',
})
export class GetTemasUseCase {

  private TemaRepository = inject(TemaRespositoryPort);

  execute(): Observable<TemasEntity[]> {
    return this.TemaRepository.getTemas();
  }
}
