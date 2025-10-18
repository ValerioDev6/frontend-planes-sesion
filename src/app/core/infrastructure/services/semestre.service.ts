import { inject, Injectable } from '@angular/core';
import { URL_SEMESTRES } from '../../../shared/config/config';
import { HttpAdapter } from '../adapters/http/http.adapter';
import { SemestreEntity } from '../../domain/entities/semestre.entity';
import { SemestreDto } from '../dto/semestres.dto';
import { delay, map, Observable } from 'rxjs';
import { SemestreMapper } from '../../domain/mappers/semestre.mapper';

@Injectable({
  providedIn: 'root'
})
export class SemestreService {

  private endpoint = `${URL_SEMESTRES}`

  private _httpAdapter = inject(HttpAdapter);

  getSemestres():Observable<SemestreEntity[]>{
    return this._httpAdapter.get<SemestreDto[]>(this.endpoint).pipe(
      delay(1000),
      map((apiUsers) => apiUsers.map( SemestreMapper.fromDtoToDomain))
    )
  }


  addSemestres( Semestres: SemestreEntity ):Observable<SemestreEntity> {
    const apiUser  = SemestreMapper.fromDomainToDto(Semestres);
    return this._httpAdapter.post<SemestreDto>(this.endpoint, apiUser).pipe(
      map(SemestreMapper.fromDtoToDomain)
    )
  }

  getSemestreById( id: string):Observable<SemestreEntity>{
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.get<SemestreDto>(url).pipe(
      map(SemestreMapper.fromDtoToDomain)
    );
  }

  updateSemestres(Semestres: SemestreEntity): Observable<void> {
    const url = `${this.endpoint}/${Semestres.id}`;
    const userApi = SemestreMapper.fromDomainToDto(Semestres);
    return this._httpAdapter.put<void>(url, userApi);
  }


  deleteSemestres( id: string):Observable<void> {
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.delete<void>(url);
  }

}