import { Injectable, inject } from '@angular/core';
import { MateriaRespositoryPort } from '../../../domain/ports/repositories/materias.respository.port';
import { Observable } from 'rxjs';
import { MateriasEntity } from '../../../domain/entities/materias.entity';

@Injectable({
  providedIn: 'root',
})
export class DeleteMateriaUseCase {
  private _materiaRepository = inject(MateriaRespositoryPort);

  execute(materiaId: string): Observable<void> {
    return this._materiaRepository.deleteMaterias( materiaId);
  }
}
