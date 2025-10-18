import { inject, Injectable } from '@angular/core';
import { EquiposRespositoryPort } from '../../domain/ports/repositories/equipos.repository.port';
import { EquiposService } from '../services/equipos.service';
import { Observable } from 'rxjs';
import { EquiposEntity } from '../../domain/entities/recursos/equipos.entity';

@Injectable({
  providedIn: 'root'
})
export class EquiposRepositoryImpl implements EquiposRespositoryPort {

  private readonly _equiposService =inject(EquiposService);

  getEquipos(): Observable<EquiposEntity[]> {

      return this._equiposService.getEquipos();
  }
  addEquipos(equipos: EquiposEntity): Observable<EquiposEntity> {

      return this._equiposService.addEquipos( equipos );
  }
  updateEquipos(equipos: EquiposEntity): Observable<void> {

      return this._equiposService.updateEquipos( equipos );
  }
  deleteEquipos(id: string): Observable<void> {

      return this._equiposService.deleteEquipos( id );
  }
  getEquiposById(id: string): Observable<EquiposEntity> {

      return this._equiposService.getEquiposById( id );
  }



}