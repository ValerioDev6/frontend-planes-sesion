import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { MaterialesRespositoryPort } from '../../../domain/ports/repositories/materiales.repository.port';

@Injectable({
  providedIn: 'root',
})
export class DeleteMaterialesUseCase {
  private _materialesRepository = inject(MaterialesRespositoryPort);

  execute(materialesId: string): Observable<void> {
    return this._materialesRepository.deleteMateriales( materialesId);
  }
}
