import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { URL_TOTAL_TAL, URL_TOTAL_TEC } from '../config/config';

@Injectable({
  providedIn: 'root'
})
export class TotalService {
  private readonly API_URL = environment.URL_SEMINARIO;

  constructor(private http: HttpClient) {}

  getTotalPlanSesionTal(): Observable<any> {
    return this.http.get(`${this.API_URL}/${URL_TOTAL_TAL}`);
  }

  getTotalPlanSesionTec(): Observable<any> {
    return this.http.get(`${this.API_URL}/${URL_TOTAL_TEC}`);
  }
}
