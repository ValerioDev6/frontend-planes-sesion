import { Injectable, inject } from '@angular/core';
import { URL_MATERIAS } from '../../../shared/config/config';
import { HttpAdapter } from '../adapters/http/http.adapter';
import { Observable, delay, map } from 'rxjs';
import { MateriasEntity } from '../../domain/entities/materias.entity';
import { MateriasDto } from '../dto/materias.dto';
import { MateriasMapper } from '../../domain/mappers/materias.mapper';

@Injectable({
  providedIn: 'root'
})
export class MateriasService {

  private endpoint = `${URL_MATERIAS}`
  private _httpAdapter = inject(HttpAdapter);

  getMaterias():Observable<MateriasEntity[]>{
    return this._httpAdapter.get<MateriasDto[]>(this.endpoint).pipe(
      delay(1000),
      map((apiUsers) => apiUsers.map( MateriasMapper.fromDtoToDomain))
    )
  }


  addMaterias( materias: MateriasEntity ):Observable<MateriasEntity> {
    const apiUser  = MateriasMapper.fromDomainToDto(materias);
    return this._httpAdapter.post<MateriasDto>(this.endpoint, apiUser).pipe(
      map(MateriasMapper.fromDtoToDomain)
    )
  }

  getMateriasById( id: string):Observable<MateriasEntity>{
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.get<MateriasDto>(url).pipe(
      map(MateriasMapper.fromDtoToDomain)
    );
  }

  updateMaterias(materias: MateriasEntity): Observable<void> {
    const url = `${this.endpoint}/${materias.id}`;
    const userApi = MateriasMapper.fromDomainToDto(materias);
    return this._httpAdapter.put<void>(url, userApi);
  }


  deleteMaterias( id: string):Observable<void> {
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.delete<void>(url);
  }
}