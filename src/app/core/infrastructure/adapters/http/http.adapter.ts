import { Injectable, inject } from '@angular/core';
import { environment } from '../../../../../environments/environment';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class HttpAdapter {

  private http = inject(HttpClient);

  get<T>(endpoint: string, params?: any): Observable<T> {
    return this.http.get<T>(`${environment.URL_SEMINARIO}${endpoint}`, { params });
  }

  post<T>(endpoint: string, body: any): Observable<T> {
    return this.http.post<T>(`${environment.URL_SEMINARIO}${endpoint}`, body);
  }

  put<T>(endpoint: string, body: any): Observable<T> {
    return this.http.put<T>(`${environment.URL_SEMINARIO}${endpoint}`, body);
  }

  delete<T>(endpoint: string): Observable<T> {
    return this.http.delete<T>(`${environment.URL_SEMINARIO}${endpoint}`);
  }
}
