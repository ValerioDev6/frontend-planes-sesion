import { inject, Injectable } from '@angular/core';
import { MaterialesRespositoryPort } from '../../domain/ports/repositories/materiales.repository.port';
import { Observable } from 'rxjs';
import { MaterialesEntity } from '../../domain/entities/recursos/materiales.entity';
import { MaterialesService } from '../services/materiales.service';

@Injectable({
  providedIn: 'root'
})
export class MaterialesRepositoryImpl implements MaterialesRespositoryPort {

  private _materialesService =inject(MaterialesService);

  getMateriales(): Observable<MaterialesEntity[]> {

      return this._materialesService.getMateriales();
  }
  addMateriales(Materiales: MaterialesEntity): Observable<MaterialesEntity> {

      return this._materialesService.addMateriales( Materiales );
  }
  updateMateriales(Materiales: MaterialesEntity): Observable<void> {

      return this._materialesService.updateMateriales( Materiales );
  }
  deleteMateriales(id: string): Observable<void> {

      return this._materialesService.deleteMateriales( id );
  }
  getMaterialesById(id: string): Observable<MaterialesEntity> {

      return this._materialesService.getMaterialesById( id );
  }
}