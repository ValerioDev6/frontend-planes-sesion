import { inject, Injectable } from '@angular/core';
import { ObjetivosRespositoryPort } from '../../domain/ports/repositories/objetivos.repository.port';
import { Observable } from 'rxjs';
import { ObjetivosEntity } from '../../domain/entities/plan-sesion/objetivos.entity';
import { ObjetivosService } from '../services/objetivos.service';

@Injectable({
  providedIn: 'root'
})
export class ObjetivosRepositoryImpl implements ObjetivosRespositoryPort {

  private _objetivosService = inject(ObjetivosService);

  getObjetivos(): Observable<ObjetivosEntity[]> {

        return this._objetivosService.getObjetivos();
  }
  addObjetivos(Objetivos: ObjetivosEntity): Observable<ObjetivosEntity> {

        return this._objetivosService.addObjetivos(Objetivos );
  }
  updateObjetivos(Objetivos: ObjetivosEntity): Observable<void> {

        return this._objetivosService.updateObjetivos( Objetivos );
  }
  deleteObjetivos(id: string): Observable<void> {

        return this._objetivosService.deleteObjetivos( id );
  }
  getObjetivosById(id: string): Observable<ObjetivosEntity> {

        return this._objetivosService.getObjetivosById( id );
  }
}