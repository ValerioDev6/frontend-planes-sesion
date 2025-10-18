import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { MaterialesRespositoryPort } from '../../../domain/ports/repositories/materiales.repository.port';
import { MaterialesEntity } from '../../../domain/entities/recursos/materiales.entity';

@Injectable({
  providedIn: 'root',
})
export class GetMaterialesUseCase {
  private _materialesRepository = inject(MaterialesRespositoryPort);

  execute(): Observable<MaterialesEntity[]> {
    return this._materialesRepository.getMateriales();
  }
}
