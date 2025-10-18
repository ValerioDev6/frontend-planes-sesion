import { Injectable, inject } from '@angular/core';
import { MateriaRespositoryPort } from '../../../domain/ports/repositories/materias.respository.port';
import { Observable } from 'rxjs';
import { MateriasEntity } from '../../../domain/entities/materias.entity';
import { MaterialesRespositoryPort } from '../../../domain/ports/repositories/materiales.repository.port';
import { MaterialesEntity } from '../../../domain/entities/recursos/materiales.entity';

@Injectable({
  providedIn: 'root',
})
export class GetMaterialesByIdUseCase {

  private _materialesRepository = inject(MaterialesRespositoryPort);

  execute(materialesId: string): Observable<MaterialesEntity> {
    return this._materialesRepository.getMaterialesById( materialesId);
  }
}
