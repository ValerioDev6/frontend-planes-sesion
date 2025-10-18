import { Injectable, inject } from '@angular/core';
import { MateriaRespositoryPort } from '../../../domain/ports/repositories/materias.respository.port';
import { Observable } from 'rxjs';
import { MateriasEntity } from '../../../domain/entities/materias.entity';

@Injectable({
  providedIn: 'root',
})
export class addMateriaUseCase {
  private _materiaRepository = inject(MateriaRespositoryPort);

  execute(materia: MateriasEntity): Observable<MateriasEntity> {
    return this._materiaRepository.addMaterias(materia);
  }
}
