import { Observable } from "rxjs";
import { CarreraEntity } from "../../entities/carrera.entity";

export abstract class CarreraRespositoryPort {
  abstract getCarreras(): Observable<CarreraEntity[]>;
  abstract addCarrera(carrera: CarreraEntity): Observable<CarreraEntity>;
  abstract updateCarrera(carrera: CarreraEntity): Observable<void>;
  abstract deleteCarrera(id: string): Observable<void>;
  abstract getCarreraById(id: string): Observable<CarreraEntity>;
}
