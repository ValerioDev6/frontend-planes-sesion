import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { TareaRespositoryPort } from '../../../domain/ports/repositories/tarea.repository.port';
import { TareaEntiy } from '../../../domain/entities/tarea.entity';

@Injectable({
  providedIn: 'root',
})
export class DeleteTareaUseCase {

  private TareaRepository = inject(TareaRespositoryPort);

  execute(tareaId:string): Observable<void> {
    return this.TareaRepository.deleteTarea(tareaId);
  }
}
