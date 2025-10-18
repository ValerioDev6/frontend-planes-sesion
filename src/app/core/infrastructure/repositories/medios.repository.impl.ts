import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { MediosRespositoryPort } from '../../domain/ports/repositories/medios.repository.port';
import { MediosService } from '../services/medios.service';
import { MediosEntity } from '../../domain/entities/ayudas/medios.entity';

@Injectable({
  providedIn: 'root'
})
export class MediosRespositoryImpl implements  MediosRespositoryPort{

  private _mediosService = inject(MediosService)


  getMedios(): Observable<MediosEntity[]> {

    return this._mediosService.getMedios();

  }
  addMedios(medios: MediosEntity): Observable<MediosEntity> {

    return this._mediosService.addMedios( medios );

  }
  updateMedios(medios: MediosEntity): Observable<void> {

    return this._mediosService.updateMedios( medios );

  }
  deleteMedios(id: string): Observable<void> {

    return this._mediosService.deleteMedios( id );

  }
  getMediosById(id: string): Observable<MediosEntity> {

    return this._mediosService.getMediosById( id );

  }


}