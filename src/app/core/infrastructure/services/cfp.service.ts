import { Injectable, inject } from '@angular/core';
import { URL_CFP } from '../../../shared/config/config';
import { HttpAdapter } from '../adapters/http/http.adapter';
import { Observable, delay, map } from 'rxjs';
import { CfpEntiTy } from '../../domain/entities/cfp.entity';
import { CfpDto } from '../dto/cfp.dto';
import { CfpMapper } from '../../domain/mappers/cfp.mapper';

@Injectable({
  providedIn: 'root'
})
export class CfpService {

  private endpoint = `${URL_CFP}`

  private _httpAdapter = inject(HttpAdapter);

  getCfps():Observable<CfpEntiTy[]>{
    return this._httpAdapter.get<CfpDto[]>(this.endpoint).pipe(
      delay(1000),
      map((apiUsers) => apiUsers.map( CfpMapper.fromDtoToDomain))
    )
  }


  addCfp( user: CfpEntiTy ):Observable<CfpEntiTy> {
    const apiUser  = CfpMapper.fromDomainToDto(user);
    return this._httpAdapter.post<CfpDto>(this.endpoint, apiUser).pipe(
      map(CfpMapper.fromDtoToDomain)
    )
  }

  getCfpById( id: string):Observable<CfpEntiTy>{
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.get<CfpDto>(url).pipe(
      map(CfpMapper.fromDtoToDomain)
    );
  }

  updateCfp(user: CfpEntiTy): Observable<void> {
    const url = `${this.endpoint}/${user.id}`;
    const userApi = CfpMapper.fromDomainToDto(user);
    return this._httpAdapter.put<void>(url, userApi);
  }


  deleteCfp( id: string):Observable<void> {
    const url = `${this.endpoint}/${id}`;
    return this._httpAdapter.delete<void>(url);
  }
}
