import { Injectable, inject } from '@angular/core';
import { URL_CARRERAS } from '../../../shared/config/config';
import { HttpAdapter } from '../adapters/http/http.adapter';
import { Observable, delay, map } from 'rxjs';
import { CarreraEntity } from '../../domain/entities/carrera.entity';
import { CarreraDto } from '../dto/carrera.dto';
import { CarreraMapper } from '../../domain/mappers/carrera.mapper';

@Injectable({
  providedIn: 'root'
})
export class CarrerasService {

  private endpoint = `${URL_CARRERAS}`

  private _httpAdapter = inject(HttpAdapter);

  getCarreras():Observable<CarreraEntity[]>{
    return this._httpAdapter.get<CarreraDto[]>(this.endpoint).pipe(
      delay(1000),
      map((apiUsers) => apiUsers.map( CarreraMapper.fromDtoToDomain))
    )
  }


  addCarrera( user: CarreraEntity ):Observable<CarreraEntity> {
    const apiUser  = CarreraMapper.fromDomainToDto(user);
    return this._httpAdapter.post<CarreraDto>(this.endpoint, apiUser).pipe(
      map(CarreraMapper.fromDtoToDomain)
    )
  }

  getCarreraById( id: string):Observable<CarreraEntity>{
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.get<CarreraDto>(url).pipe(
      map(CarreraMapper.fromDtoToDomain)
    );
  }

  updateCarrera(user: CarreraEntity): Observable<void> {
    const url = `${this.endpoint}/${user.id}`;
    const userApi = CarreraMapper.fromDomainToDto(user);
    return this._httpAdapter.put<void>(url, userApi);
  }


  deleteCarrera( id: string):Observable<void> {
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.delete<void>(url);
  }
}
