import { Injectable, inject } from '@angular/core';
import { CarreraRespositoryPort } from '../../domain/ports/repositories/carrera.repository.port';
import { Observable } from 'rxjs';
import { CarreraEntity } from '../../domain/entities/carrera.entity';
import { CarrerasService } from '../services/carreras-.service';

@Injectable({
  providedIn: 'root'
})
export class CarreraRespositoryImpl implements CarreraRespositoryPort {

  private _carreraService = inject(CarrerasService);

  getCarreras(): Observable<CarreraEntity[]> {

    return this._carreraService.getCarreras();

  }
  addCarrera(carrera: CarreraEntity): Observable<CarreraEntity> {

    return this._carreraService.addCarrera( carrera );

  }
  updateCarrera(carrera: CarreraEntity): Observable<void> {

    return this._carreraService.updateCarrera( carrera);

  }
  deleteCarrera(id: string): Observable<void> {

    return this._carreraService.deleteCarrera( id );

  }
  getCarreraById(id: string): Observable<CarreraEntity> {

    return this._carreraService.getCarreraById( id );

  }
}