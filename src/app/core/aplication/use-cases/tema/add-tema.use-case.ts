import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { TemaRespositoryPort } from '../../../domain/ports/repositories/temas.repository.port';
import { TemasEntity } from '../../../domain/entities/temas.entity';

@Injectable({
  providedIn: 'root',
})
export class AddTemaUseCase {

  private TemaRepository = inject(TemaRespositoryPort);

  execute(Tema:TemasEntity): Observable<TemasEntity> {
    return this.TemaRepository.addTemas( Tema );
  }
}
