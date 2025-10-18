import { inject, Injectable } from '@angular/core';
import { URL_TAREAS } from '../../../shared/config/config';
import { HttpAdapter } from '../adapters/http/http.adapter';
import { delay, map, Observable } from 'rxjs';
import { TareaEntiy } from '../../domain/entities/tarea.entity';
import { TareaMapper } from '../../domain/mappers/tarea.mapper';
import { TareaDto } from '../dto/tarea.dto';

@Injectable({
  providedIn: 'root'
})
export class TareaService {


  private endpoint = `${URL_TAREAS}`

  private _httpAdapter = inject(HttpAdapter);

  getTareas():Observable<TareaEntiy[]>{
    return this._httpAdapter.get<TareaDto[]>(this.endpoint).pipe(
      delay(1000),
      map((apiUsers) => apiUsers.map( TareaMapper.fromDtoToDomain))
    )
  }


  addTareas( Tareas: TareaEntiy ):Observable<TareaEntiy> {
    const apiUser  = TareaMapper.fromDomainToDto(Tareas);
    return this._httpAdapter.post<TareaDto>(this.endpoint, apiUser).pipe(
      map(TareaMapper.fromDtoToDomain)
    )
  }

  getTareaById( id: string):Observable<TareaEntiy>{
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.get<TareaDto>(url).pipe(
      map(TareaMapper.fromDtoToDomain)
    );
  }

  updateTareas(Tareas: TareaEntiy): Observable<void> {
    const url = `${this.endpoint}/${Tareas.id}`;
    const userApi = TareaMapper.fromDomainToDto(Tareas);
    return this._httpAdapter.put<void>(url, userApi);
  }


  deleteTareas( id: string):Observable<void> {
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.delete<void>(url);
  }
}