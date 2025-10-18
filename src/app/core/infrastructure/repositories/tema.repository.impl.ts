import { inject, Injectable } from '@angular/core';
import { TemaRespositoryPort } from '../../domain/ports/repositories/temas.repository.port';
import { Observable } from 'rxjs';
import { TemasEntity } from '../../domain/entities/temas.entity';
import { TemasService } from '../services/tema.service';

@Injectable({
  providedIn: 'root'
})
export class TemaRepositoryImpl implements   TemaRespositoryPort {

  private _temasService = inject(TemasService);

  getTemas(): Observable<TemasEntity[]> {

    return this._temasService.getTemas();

  }
  addTemas(entity: TemasEntity): Observable<TemasEntity> {

    return this._temasService.addTemas(entity);

  }
  updateTemas(entity: TemasEntity): Observable<void> {

    return this._temasService.updateTemas( entity );

  }
  deleteTemas(id: string): Observable<void> {

    return this._temasService.deleteTemas(id);

  }
  getTemaById(id: string): Observable<TemasEntity> {

    return this._temasService.getTemasById( id );

  }
}