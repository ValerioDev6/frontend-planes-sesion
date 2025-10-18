import { inject, Injectable } from '@angular/core';
import { URL_MATERIALES } from '../../../shared/config/config';
import { HttpAdapter } from '../adapters/http/http.adapter';
import { delay, map, Observable } from 'rxjs';
import { MaterialesEntity } from '../../domain/entities/recursos/materiales.entity';
import { MaterialesDto } from '../dto/recursos/materiales.dto';
import { MaterialesMapper } from '../../domain/mappers/recursos/materiales.mapper';

@Injectable({
  providedIn: 'root'
})
export class MaterialesService {


  private endpoint = `${URL_MATERIALES}`

  private _httpAdapter = inject(HttpAdapter);

  getMateriales():Observable<MaterialesEntity[]>{
    return this._httpAdapter.get<MaterialesDto[]>(this.endpoint).pipe(
      delay(1000),
      map((apiUsers) => apiUsers.map( MaterialesMapper.fromDtoToDomain))
    )
  }


  addMateriales( Materiales: MaterialesEntity ):Observable<MaterialesEntity> {
    const apiUser  = MaterialesMapper.fromDomainToDto(Materiales);
    return this._httpAdapter.post<MaterialesDto>(this.endpoint, apiUser).pipe(
      map(MaterialesMapper.fromDtoToDomain)
    )
  }

  getMaterialesById( id: string):Observable<MaterialesEntity>{
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.get<MaterialesDto>(url).pipe(
      map(MaterialesMapper.fromDtoToDomain)
    );
  }

  updateMateriales(Materiales: MaterialesEntity): Observable<void> {
    const url = `${this.endpoint}/${Materiales.id}`;
    const userApi = MaterialesMapper.fromDomainToDto(Materiales);
    return this._httpAdapter.put<void>(url, userApi);
  }


  deleteMateriales( id: string):Observable<void> {
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.delete<void>(url);
  }
}