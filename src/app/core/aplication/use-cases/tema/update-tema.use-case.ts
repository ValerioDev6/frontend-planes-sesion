import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { TemaRespositoryPort } from '../../../domain/ports/repositories/temas.repository.port';
import { TemasEntity } from '../../../domain/entities/temas.entity';

@Injectable({
  providedIn: 'root',
})
export class UpdateTemaUseCase {

  private TemaRepository = inject(TemaRespositoryPort);

  execute(Tema:TemasEntity): Observable<void> {
    return this.TemaRepository.updateTemas( Tema );
  }
}
