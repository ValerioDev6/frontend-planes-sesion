import { Injectable, inject } from '@angular/core';
import { EscuelaRespositoryPort } from '../../domain/ports/repositories/escuela.respository.port';
import { Observable } from 'rxjs';
import { EscuelaEntity } from '../../domain/entities/escuela.entity';
import { EscuelasService } from '../services/escuela.service';

@Injectable({
  providedIn: 'root'
})
export class EscuelaRepositoryImpl implements EscuelaRespositoryPort {

  private _escuelaService = inject(EscuelasService)

  getEscuelas(): Observable<EscuelaEntity[]> {

      return this._escuelaService.getEscuelas();
  }
  addEscuela(escuela: EscuelaEntity): Observable<EscuelaEntity> {

      return this._escuelaService.addEscuela( escuela );
  }
  updateEscuela(escuela: EscuelaEntity): Observable<void> {

      return this._escuelaService.updateEscuela( escuela );
  }
  deleteEscuela(id: string): Observable<void> {

      return this._escuelaService.deleteEscuela( id );
  }
  getEscuelaById(id: string): Observable<EscuelaEntity> {

      return this._escuelaService.getEscuelaById( id );
  }


}