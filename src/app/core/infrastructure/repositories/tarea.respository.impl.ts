import { inject, Injectable } from '@angular/core';
import { TareaRespositoryPort } from '../../domain/ports/repositories/tarea.repository.port';
import { Observable } from 'rxjs';
import { TareaEntiy } from '../../domain/entities/tarea.entity';
import { TareaService } from '../services/tarea.service';

@Injectable({
  providedIn: 'root'
})
export class TareaRepositoryImpl implements TareaRespositoryPort {

  private   _tareaService = inject(TareaService);

  getTarea(): Observable<TareaEntiy[]> {

      return this._tareaService.getTareas();
  }
  addTarea(entity: TareaEntiy): Observable<TareaEntiy> {

      return this._tareaService.addTareas( entity );
  }
  updateTarea(entity: TareaEntiy): Observable<void> {

      return this._tareaService.updateTareas( entity );
  }
  deleteTarea(id: string): Observable<void> {

      return this._tareaService.deleteTareas( id );
  }
  getTareaById(id: string): Observable<TareaEntiy> {

      return this._tareaService.getTareaById( id );
  }
}