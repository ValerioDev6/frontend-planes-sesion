import { Injectable, inject } from '@angular/core';
import { MateriaRespositoryPort } from '../../../domain/ports/repositories/materias.respository.port';
import { Observable } from 'rxjs';
import { MateriasEntity } from '../../../domain/entities/materias.entity';

@Injectable({
  providedIn: 'root',
})
export class GetMateriasUseCase {
  private _materiaRepository = inject(MateriaRespositoryPort);

  execute(): Observable<MateriasEntity[]> {
    return this._materiaRepository.getMaterias();
  }
}
