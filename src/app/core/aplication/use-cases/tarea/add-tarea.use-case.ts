import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { TareaRespositoryPort } from '../../../domain/ports/repositories/tarea.repository.port';
import { TareaEntiy } from '../../../domain/entities/tarea.entity';

@Injectable({
  providedIn: 'root',
})
export class AddTareaUseCase {

  private TareaRepository = inject(TareaRespositoryPort);

  execute(Tarea:TareaEntiy): Observable<TareaEntiy> {
    return this.TareaRepository.addTarea( Tarea );
  }
}
