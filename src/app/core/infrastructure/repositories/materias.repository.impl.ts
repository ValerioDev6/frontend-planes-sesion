import { Injectable, inject } from '@angular/core';
import { MateriaRespositoryPort } from '../../domain/ports/repositories/materias.respository.port';
import { Observable } from 'rxjs';
import { MateriasEntity } from '../../domain/entities/materias.entity';
import { MateriasService } from '../services/materias.service';

@Injectable({
  providedIn: 'root'
})
export class MateriasRespositoryImpl implements MateriaRespositoryPort {

  private _materiasService = inject(MateriasService);

  getMaterias(): Observable<MateriasEntity[]> {

      return this._materiasService.getMaterias()
  }
  addMaterias(materias: MateriasEntity): Observable<MateriasEntity> {

      return this._materiasService.addMaterias( materias );
  }
  updateMaterias(materias: MateriasEntity): Observable<void> {

      return this._materiasService.updateMaterias( materias );
  }
  deleteMaterias(id: string): Observable<void> {

      return this._materiasService.deleteMaterias( id );
  }
  getMateriasById(id: string): Observable<MateriasEntity> {

      return this._materiasService.getMateriasById( id );
  }
}