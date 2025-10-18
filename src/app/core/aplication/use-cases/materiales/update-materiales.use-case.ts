import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { MaterialesRespositoryPort } from '../../../domain/ports/repositories/materiales.repository.port';
import { MaterialesEntity } from '../../../domain/entities/recursos/materiales.entity';

@Injectable({
  providedIn: 'root',
})
export class UpdateMaterialesUseCase {
  private _materialesRepository = inject(MaterialesRespositoryPort);

  execute(materiales: MaterialesEntity): Observable<void> {
    return this._materialesRepository.updateMateriales(materiales);
  }
}
